const columnDefinition = [
    { field: "appointmentDate", headerName: "Fecha" },
    { field: "title", headerName: "Asunto" },
    { field: "speciality", headerName: "Especialidad" },
];

const gridOptions = {
    columnDefs: columnDefinition,
    rowData: [],
    rowSelection: "single",

    //defaults

    defaultColDef: { sortable: true, filter: true },

    // event handler
     onGridReady: params => {
        gridOptions.api = params.api;
    }

};


document.addEventListener('DOMContentLoaded', () => {
    const gridDiv = document.querySelector('#myGridAppointments');
    agGrid.createGrid(gridDiv, gridOptions);
});
