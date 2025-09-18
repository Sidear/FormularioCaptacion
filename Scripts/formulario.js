//#region "Cosas que aparecen"

//Aparece para rellenar qué kit consulting
    function toggleKitConsulting(value) {
        const select = document.getElementById('tipoKitConsulting');
        const input = document.querySelector('input[name="tipoKitConsulting"]');
        if (value === 'si') {
            select.style.display = 'block';
        } else {
            select.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparecen la cantidad de licencias A3erp (lo comentado es para hacer que la informacion que requiere el ERP vaya ligada a su servicio)
    function toggleA3erp(value) {
        const checkbox = document.querySelector('input[value="A3erp"]');
        const div = document.getElementById('A3erpLicencia');
        //const div2 =document.getElementById('A3ERP')
        const input = document.querySelector('input[name="licenciasA3erp"]');
        if (checkbox.checked) {
            div.style.display = 'block';
            input.value = 1;
            //div2.style.display = 'block';
        } else {
            div.style.display = 'none';
            //div2.style.display = 'none';
            if (input) input.value = '';
        }
    }


//Aparecen la cantidad de licencias A3Innuva
    function toggleA3Innuva(value) {
        const checkbox = document.querySelector('input[value="A3Innuva"]');
        const div = document.getElementById('A3Innuva');
        const input = document.querySelector('input[name="licenciasA3Innuva"]');
        if (checkbox.checked) {
            div.style.display = 'block';
            input.value = 1;
        } else {
            div.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparecen la cantidad de licencias A3Factura
    function toggleA3Factura(value) {
        const checkbox = document.querySelector('input[value="A3Factura"]');
        const div = document.getElementById('A3Factura');
        const input = document.querySelector('input[name="licenciasA3Factura"]');
        if (checkbox.checked) {
            div.style.display = 'block';
            input.value = 1;
        } else {
            div.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparecen la cantidad de licencias A3Contabilidad
    function toggleA3Contabilidad(value) {
        const checkbox = document.querySelector('input[value="A3Contabilidad"]');
        const div = document.getElementById('A3Contabilidad');
        const input = document.querySelector('input[name="licenciasA3Contabilidad"]');
        if (checkbox.checked) {
            div.style.display = 'block';
            input.value = 1;
        } else {
            div.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparece la cantidad de licencias de Business intelligence
    function toggleBusinessIntelligence(value) {
        const checkbox = document.querySelector('input[value="Business_Intelligence"]');
        const div = document.getElementById('businessIntelligence');
        const input = document.querySelector('input[name="licenciasBusinessIntelligence"]');
        if (checkbox.checked) {
            div.style.display = 'block';
            input.value = 1;
        } else {
            div.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparecen la cantidad de licencias IRecursos
    function toggleIRecursos(value) {
        const checkbox = document.querySelector('input[value="IRecursos"]');
        const div = document.getElementById('IRecursos');
        const input = document.querySelector('input[name="licenciasIRecursos"]');
        if (checkbox.checked) {
            div.style.display = 'block';
            input.value = 1;
        } else {
            div.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparecen la cantidad de licencias Pipedrive
    function togglePipedrive(value) {
        const checkbox = document.querySelector('input[value="Pipedrive"]');
        const div = document.getElementById('Pipedrive');
        const input = document.querySelector('input[name="licenciasPipedrive"]');
        if (checkbox.checked) {
            div.style.display = 'block';
            input.value = 1;
        } else {
            div.style.display = 'none';
            if (input) input.value = '';
        }
    }


//Aparecen la cantidad de licencias DOAS
    function toggleDOAS(value) {
        const checkbox = document.querySelector('input[value="Doas"]');
        const div = document.getElementById('Doas');
        const input = document.querySelector('input[name="licenciasDOAS"]');
        if (checkbox.checked) {
            div.style.display = 'block';
            input.value = 1;
        } else {
            div.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparecen la cantidad de licencias POSA
    function togglePOSA(value) {
        const checkbox = document.querySelector('input[value="Posa"]');
        const div = document.getElementById('Posa');
        const input = document.querySelector('input[name="licenciasPOSA"]');
        if (checkbox.checked) {
            div.style.display = 'block';
            input.value = 1;
        } else {
            div.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparece info Web
    function toggleWeb(value) {
        const checkbox = document.querySelector('input[value="Web"]');
        const div = document.getElementById('_Web');
        const input = document.querySelector('input[name="licenciaWeb"]');
        if (checkbox.checked) {
            div.style.display = 'block';
        } else {
            div.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparecen los checkboxes de migrar datos
    function toggleCheckboxes(value) {
        const div = document.getElementById('checkboxes');
        const otrosDiv = document.getElementById('otros');
        const otrosInput = document.querySelector('input[name="otros"]');

        if (value === 'si') {
            div.style.display = 'block';
        } else {
            div.style.display = 'none';
            div.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
            otrosDiv.style.display = 'none';
            if (otrosInput) otrosInput.value = '';
        }
    }

//Aparece para rellenar otros (en la parte de migrar datos)
    function toggleOtros() {
        const checkbox = document.querySelector('input[value="Otros"]');
        const div = document.getElementById('otros');
        const input = document.querySelector('input[name="otros"]');
        if (checkbox.checked) {
            div.style.display = 'block';
        } else {
            div.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparecen los años para historicos
    function toggleHistoricos(value) {
        const div = document.getElementById('anys');
        const input = document.querySelector('input[name="anys"]');
        if (value === 'si') {
            div.style.display = 'block';
        } else {
            div.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparecen los kits
    function toggleKits(value) {
        const select = document.getElementById('kits_');
        const select2 = document.getElementById('infoKits');
        const input = document.querySelector('input[name="infoKits"]');
        if (value === 'si') {
            select.style.display = 'block';
            select2.style.display = 'block';
        } else {
            select.style.display = 'none';
            select.selectedIndex = 0;
            select2.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparecen los formatos de impresion
    function toggleImpresion(value) {
        const select = document.getElementById('impresion');
        if (value === 'si') {
            select.style.display = 'block';
        } else {
            select.style.display = 'none';
            select.selectedIndex = 0;
        }
    }

    //Parte de Venta
        function toggleVenta(value) {
            const select = document.getElementById('impresionVenta');
            if (value === 'venta') {
                select.style.display = 'block';
            } else {
                select.style.display = 'none';
                select.selectedIndex = 0;
            }
        }

        function toggleOtrosVenta(value) {
            const checkbox = document.querySelector('input[value="Otros_Venta"]');
            const select = document.getElementById('otrosVenta');
            const input = document.querySelector('input[name="otrosVenta"]');
            if (checkbox.checked) {
                select.style.display = 'block';
            } else {
                select.style.display = 'none';
                if (input) input.value = '';
            }
        }

    //Parte de Compra
        function toggleCompra(value) {
            const select = document.getElementById('impresionCompra');
            if (value === 'compra') {
                select.style.display = 'block';
            } else {
                select.style.display = 'none';
                select.selectedIndex = 0;
            }
        }

        function toggleOtrosCompra(value) {
            const checkbox = document.querySelector('input[value="Otros_Compra"]');
            const select = document.getElementById('otrosCompra');
            const input = document.querySelector('input[name="otrosCompra"]');
            if (checkbox.checked) {
                select.style.display = 'block';
            } else {
                select.style.display = 'none';
                if (input) input.value = '';
            }
        }

//Aparecen los niveles del centro de costes
    function toggleCostes(value) {
        const select = document.getElementById('nivel');
        if (value === 'si') {
            select.style.display = 'block';
        } else {
            select.style.display = 'none';
            select.selectedIndex = 0;
        }
    }

//Aparece la descripcion de Analitica
    function toggleAnalitica(value) {
        const select = document.getElementById('descAnalitica');
        const input = document.querySelector('input[name="descAnalitica"]');
        if (value === 'si') {
            select.style.display = 'block';
        } else {
            select.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparece la descripcion de desarrollo
    function toggleDesarrollo(value) {
        const select = document.getElementById('descDesarrollo');
        const input = document.querySelector('input[name="descDesarrollo"]');
        if (value === 'si') {
            select.style.display = 'block';
        } else {
            select.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparece la descripcion de tpv
    function toggleTPV(value) {
        const select = document.getElementById('_tpv');
        const input = document.querySelector('input[name="_tpv"]');
        if (value === 'si') {
            select.style.display = 'block';
        } else {
            select.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparece la descripcion del control de stocks
    function toggleStocks(value) {
        const select = document.getElementById('_stocks');
        const input = document.querySelector('input[name="_stocks"]');
        if (value === 'si') {
            select.style.display = 'block';
        } else {
            select.style.display = 'none';
            if (input) input.value = '';
        }
    }

//Aparece para rellenar en caso de que se utilice otra conexion al servidor
        function toggleConexionOtros(value) {
        const radio = document.querySelector('input[value="Otro programa"]');
        const select = document.getElementById('_ConexionOtro');
        const input = document.querySelector('input[name="_ConexionOtro"]');
        if (radio.checked) {
            select.style.display = 'block';
        } else {
            select.style.display = 'none';
            if (input) input.value = '';
        }
    }

//#endregion

//#region "Generar PDF"
async function generarPDF(formData) {
    
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        

        const servicios = formData.getAll("servicios").join(", ");
        const migrar = formData.getAll("migrar").join(", ");
        const impresion =formData.getAll("_impresion").join(",");
        const Venta = formData.getAll("Venta").join(", ");
        const Compra = formData.getAll("Compra").join(", ");


        const empresa = formData.get("empresa");
        const nombreArchivo = `Formulario_${empresa.replace(/\s+/g, "_")}.pdf`;
        const titulo = `Formulario ${empresa.replace(/\s+/g, "_")}`;
        const logo = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABJ0AAASdCAYAAADqsC1HAAAACXBIWXMAAC4jAAAuIwF4pT92AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAcEhJREFUeNrs3UuMnOWBLv43cYQwkJiLcehgjru5GSLU7uxanGhsJHTEJrJZpWUWbo28ODt8pDBnM5LLUpQZEWnSFllwRrHokv7602gWtJVNQJPpshMISMhuVzgyeDBVbWMb8LVxuI+HU29/RcaAL335quq7/H7Sq1rEsd1POR31o+996ltffPFFAAAAAIA0fVsEAAAAAKRN6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pROAAAAAKRO6QQAAABA6pRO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JwAAAADCCZ0AAAAACCd0AgAAACCc0AkAAACAcEInAAAAAMIJnQAAAAAIJ3QCAAAAIJzQCQAAAIBwQicAAAAAwgmdAAAAAAgndAIAAAAgnNAJAAAAgHBCJwAAAADCCZ0AAAAACCd0AgAAACCc0AkAAACAcEInAAAAAMIJnQAAAAAIJ3QCAAAAIJzQCQAAAIBwQicAAAAAwgmdAAAAAAgndAIAAAAgnNAJAAAAgHBCJwAAAADCCZ0AAAAACCd0AgAAACCc0AkAAACAcEInAAAAAMIJnQAAAAAIJ3QCAAAAIJzQCQAAAIBwQicAAAAAwgmdAAAAAAgndAIAAAAgnNAJAAAAgHBCJwAAAADCCZ0AAAAACCd0AgAAACCc0AkAAACAcEInAAAAAMIJnQAAAAAIJ3QCAAAAIJzQCQAAAIBwQicAAAAAwgmdAAAAAAgndAIAAAAgnNAJAAAAgHBCJwAAAADCCZ0AAAAACCd0AgAAACCc0AkAAACAcEInAAAAAMIJnQAAAAAIJ3QCAAAAIJzQCQAAAIBwQicAAAAAwgmdAAAAAAgndAIAAAAgnNAJAAAAgHBCJwAAAADCCZ0AAAAACCd0AgAAACCc0AkAAACAcEInAAAAAMIJnQAAAAAIJ3QCAAAAIJzQCQAAAIBwQicAAAAAwgmdAAAAAAgndAIAAAAgnNAJAAAAgHBCJwAAAADCCZ0AAAAACCd0AgAAACCc0AkAAACAcEInAAAAAMIJnQAAAAAIJ3QCAAAAIJzQCQAAAIBwQicAAAAAwgmdAAAAAAgndAIAAAAgnNAJAAAAgHBCJwAAAADCCZ0AAAAACCd0AgAAACCc0AkAAACAcEInAAAAAMIJnQAAAAAIJ3QCAAAAIJzQCQAAAIBwQicAAAAAwgmdAAAAAAgndAIAAAAgnNAJAAAAgHBCJwAAAADCCZ0AAAAACCd0AgAAACCc0AkAAACAcEInAAAAAMIJnQAAAAAIJ3QCAAAAIJzQCQAAAIBwQicAAAAAwgmdAAAAAAgndAIAAAAgnNAJAAAAgHBCJwAAAADCCZ0AAAAACCd0AgAAACCc0AkAAACAcEInAAAAAMIJnQAAAAAIJ3QCAAAAIJzQCQAAAIBwQicAAAAAwgmdAAAAAAgndAIAAAAgnNAJAAAAgHBCJwAAAADCCZ0AAAAACCd0AgAAACCc0AkAAACAcEInAAAAAMIJnQAAAAAIJ3QCAAAAIJzQCQAAAIBwQicAAAAAwv3/AgwAi+TZHVWn0dQAAAAASUVORK5CYII=";
        doc.addImage(logo, "PNG", 178, 0, 24, 24);
        const secciones = [
            {
                titulo: "Datos del Cliente",
                datos: [
                    ["Empresa", empresa],
                    ["Persona de contacto", formData.get("contacto")],
                    ["Dirección", formData.get("direccion")],
                    ["Teléfono", formData.get("telefono")],
                    ["Mail", formData.get("mail")],
                    ["Sector", formData.get("sector")]  
                ]
            },
            {
                titulo: "Datos Administrativos",
                datos: [
                    ["Fecha que solicita el cliente de inicio", formData.get("puestaEnMarcha")],
                    ["¿Requiere kit digital?", formData.get("kitDigital")],
                    ["¿Requiere kit consulting?", formData.get("kitConsulting")],
                    ["¿Qué kit consulting precisa el cliente?", formData.get("tipoKitConsulting")],
                    ["Servicios a contratar", servicios],
                    ["Licencias a contratar de A3erp", formData.get("licenciasA3erp")],
                    ["Licencias a contratar de A3Innuva", formData.get("licenciasA3Innuva")],
                    ["Licencias a contratar de A3Factura", formData.get("licenciasA3Factura")],
                    ["Licencias a contratar de A3Contabilidad", formData.get("licenciasA3Contabilidad")],
                    ["Licencias a contratar de Business Intelligence", formData.get("licenciasBusinessIntelligence")],
                    ["Licencias a contratar de IRecursos", formData.get("licenciasIRecursos")],
                    ["Licencias a contratar de Pipedrive", formData.get("licenciasPipedrive")],
                    ["Licencias a contratar de Doas", formData.get("licenciasDOAS")],
                    ["Licencias a contratar de Posa", formData.get("licenciasPOSA")],
                    ["Información adicional sobre el servicio web", formData.get("licenciaWeb")]
                ]
            },
            {
                titulo: "Informacion que requiere del ERP",
                datos: [
                    ["¿Hay necesidad de migrar datos?", formData.get("datos")],
                    ["¿Qué datos migrar?", migrar],
                    ["Otros datos", formData.get("otros")],
                    ["¿Quiere importar históricos?", formData.get("historicos")],
                    ["¿Cuántos años?", formData.get("anys")],
                    ["¿Trabaja con Kits (Articulos)?", formData.get("kits")],
                    ["Cantidad seleccionada de kits", formData.get("kits_")],
                    ["Más infromación sobre los kits", formData.get("infoKits")],
                    ["¿Necesita formatos de impresión específicos?", formData.get("impresion")],
                    ["Tipo de formato", impresion],
                    ["Formatos de impresion de venta", Venta],
                    ["Otros formatos de venta", formData.get("otrosVenta")],
                    ["Formatos de impresion de compra", Compra],
                    ["Otros formatos de compra", formData.get("otrosCompra")],
                    ["¿Requiere centro de costes?", formData.get("centroCostes")],
                    ["Nivel del centro de costes", formData.get("nivel")],
                    ["¿Requiere analítica?", formData.get("analitica")],
                    ["¿Requiere desarrollo?", formData.get("desarrollo")],
                    ["Necesidades del cliente en cuanto a Desarrollo", formData.get("descDesarrollo")],
                    ["¿Requiere TPV?", formData.get("tpv")],
                    ["Necesidades del cliente en cuanto al TPV", formData.get("_tpv")],
                    ["¿Requiere control de stocks?", formData.get("stocks")],
                    ["Necesidades del cliente en cuanto al control de stocks", formData.get("_stocks")],
                    ["¿De que forma nos conectamos al servidor?", formData.get("conectar")],
                    ["¿Que otro programa?", formData.get("_ConexionOtro")]  
                ]
            }  
        ];

        let y = 20;

        doc.setFont("helvetica", "bold");
        doc.text(titulo, 14, y);
        y += 10;

        secciones.forEach(seccion => {

            doc.setFont("helvetica", "bold");
            doc.setFontSize(12);
            doc.text(seccion.titulo, 14, y);
            y += 6;

            const datosFiltrados = seccion.datos.filter(([campo, valor]) => valor && valor.toString().trim() !== "");

            doc.autoTable({
                startY: y,
                head: [["Campo", "Valor"]],
                body: datosFiltrados,
                theme: 'grid',
                headStyles: {
                fillColor: [97, 166, 65],
                textColor: [255, 255, 255],
                halign: 'center',
                fontStyle: 'bold'
                },
                styles: {
                fontSize: 10,
                cellPadding: 3
                },
                margin: { left: 14, right: 14 }
            });

            y = doc.lastAutoTable.finalY + 10;

            if (y > 270) {
                doc.addPage();
                y = 20;
            }
        });

        const totalPages = doc.getNumberOfPages();
        doc.setPage(totalPages);

        const margin = 20;
        const boxWidth = 100;
        const boxHeight = 50;
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();
        const boxX = pageWidth - boxWidth - margin;
        const boxY = pageHeight - boxHeight - margin;

        doc.setDrawColor(0);
        doc.setLineWidth(0.5);
        doc.rect(boxX, boxY, boxWidth, boxHeight);

        doc.setFontSize(10);
        doc.text("Firma cliente: ", boxX + 5, boxY + 10)

        const fechaTexto = "Fecha: ..../..../......";
        const textWidth = doc.getTextWidth(fechaTexto);
        doc.text(fechaTexto, boxX + boxWidth - textWidth - 5, boxY + boxHeight - 5);

        // doc.save(nombreArchivo);
        return{ doc, nombreArchivo};
}
//#endregion

//#region Descargar PDF
document.getElementById("DescargarMail").addEventListener("click", async function (e) {
      const form = document.getElementById("formulario");

        if (!form.checkValidity()) {
            console.log("Formulario inválido");
            form.reportValidity();
            return;
        }
    const formData = new FormData(document.getElementById("formulario"));
    const { doc, nombreArchivo } = await generarPDF(formData);
    doc.save(nombreArchivo);
    });
//#endregion

//#region EnviarMail

var publicationType = "local";

function getAjaxURL() {
    return window.location.origin + "/";
}

function enviarCaptacionPDF(formDataToSend) {
    return new Promise(function (resolve, reject) {
        $.ajax({
            type: 'POST',
            url: getAjaxURL() + 'Enviarcaptacion.asmx/enviarPDFCorreoSimple',
            data: formDataToSend,
            processData: false,
            contentType: false,
            success: function () {
                alertaBasica('success', 'PDF enviado correctamente');
                resolve(true);
            },
            error: function (xhr, status, error) {
                console.error("Error al enviar el PDF:", xhr.responseText);
                alertaBasica('warning', 'Error al enviar el PDF');
                reject(new Error("Error al enviar el PDF: " + xhr.responseText));
            }
        });
    });
}

document.getElementById("EnviarMail").addEventListener("click", async function () {
    const form = document.getElementById("formulario");

    if (!form.checkValidity()) {
        console.log("Formulario inválido");
        form.reportValidity();
        return;
    }

    const formData = new FormData(form);
    const { doc, nombreArchivo } = await generarPDF(formData); // ← tu función que genera el PDF

    const pdfBlob = doc.output("blob");
    const formDataToSend = new FormData();
    formDataToSend.append("archivo", pdfBlob, nombreArchivo);

    enviarCaptacionPDF(formDataToSend)
        .then(() => {
            console.log("PDF enviado correctamente");
        })
        .catch((error) => {
            console.error("Error:", error);
        });
});


//#endregion