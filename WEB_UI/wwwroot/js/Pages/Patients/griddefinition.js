const columnDefinition = [
    { field: "socialSecurityId", headerName: "Social Sec. ID" },
    { field : "name", headerName: "Nombre" },
    { field : "lastName", headerName: "Apellido" },
];

const gridOptions = {
    columnDefs: columnDefinition,
    rowData: [],
    rowSelection: "single",

    //defaults

    defaultColDef: { sortable: true, filter: true },

    // event handler
    onRowDoubleClicked: params => {
        ProcessDoubleClick(params);

    },

    onGridReady: params => {
        gridOptions.api = params.api;
    }

};

function ProcessDoubleClick(params) {
    let view = new PatientList();
    view.GetPatientDetails(params.data);
}

document.addEventListener('DOMContentLoaded', () => {
    const gridDiv = document.querySelector('#myGrid');
    agGrid.createGrid(gridDiv, gridOptions);
});
