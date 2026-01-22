import axios from "axios";
import { ALERT_CUSTOM_MESSAGE } from "@constants/shared";
import { actionGoTo, actionGoToHome, actionReload } from "@utils/index";

export const getData = async ({ data = {}, method = 'get', headers = {}, url }) => {
    try {
        return await axios({
            data,
            headers,
            method,
            url
        })
            .then(res => res)
            .catch(err => err)
    } catch (err) {
        /* if (err instanceof Error) {
            if (err?.message) {
                console.error(err.message);
            } else {
                console.error('Ocurrió un error');
            }
        } else {
            console.error(err);
        } */
        return err;
    }
};

export const handleSubmit = async (e) => {
    e.preventDefault();

    toggleSpinner();

    setTimeout(async () => {

        const method = e.target.dataset.method;
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        const id = formData.get("id");
        const enctype = e.target.enctype;
        let headers = {};
        let url = e.target.action;

        if (enctype === "multipart/form-data") {
            headers = {
                accept: "application/json",
                "Content-Type": "multipart/form-data",
            };
        }

        if (id) {
            formData.delete("id");
            url += `/${id}`;
        }

        try {

            await axios({
                data,
                headers,
                method,
                url,
            })
                .then((res) => {
                    if (res?.data?.message) {
                        if (res.data?.reload) {
                            location.reload();
                            toggleSpinner();
                            return;
                        } else {
                            showModal({ message: res.data.message });
                        }
                    } else if (res?.status) {
                        showModal({ message: ALERT_CUSTOM_MESSAGE[res.status] });
                    } else {
                        showModal({ message: "La solicitud ha sido procesada" });
                    }
                })
                .catch((err) => {
                    if (err.response) {
                        if (err.response?.data?.message) {
                            showModal({ message: err.response.data.message });
                        } else if (err.response?.status) {
                            showModal({ message: ALERT_CUSTOM_MESSAGE[err.response.status] });
                        } else {
                            showModal({
                                message: "Ocurrió un error al procesar la respuesta de la solicitud",
                            });
                        }
                    } else if (err.request) {
                        showModal({
                            message: "No hubo respuesta del servidor. Revisa tu conexión.",
                        });
                    } else {
                        showModal({
                            message: err?.message || "Ocurrió un error inesperado con la solicitud",
                        });
                    }
                });
            toggleSpinner();
        } catch (err) {
            showModal({ message: "Ha ocurrido un error inesperado" });
            toggleSpinner();
        }
    }, 500);
};

export const toggleSpinner = (action = null) => {
    const spinner = document.getElementById('spinner');
    if (spinner) {
        if (action) {
            if (action == 'show') {
                spinner.classList.remove('hidden');
            } else {
                spinner.classList.add('hidden');
            }
        } else {
            spinner.classList.toggle('hidden');
        }
    }
};

export const showModal = ({ action = { method: 'reload', params: { url: '/' } }, message }) => {
    const alert = document.getElementById('alert');
    const alertButton = document.getElementById('alert-button');
    const alertMessage = document.getElementById('alert-message');
    alertMessage.innerHTML = message;
    if (action.method) {
        switch (action.method) {
            case 'goTo':
                alertButton.addEventListener('click', () => {
                    actionGoTo(action.params);
                });
                break;
            case 'goToHome':
                alertButton.addEventListener('click', actionGoToHome);
                break;
            case 'reload':
                alertButton.addEventListener('click', actionReload);
                break;
        }
    } else {
        actionReload();
    }
    alert.classList.toggle('hidden');
}