const columnDefinition = [
    { field: "securityId", headerName: "Sec. ID" },
    { field: "name", headerName: "Nombre" },
    { field: "alias", headerName: "Alias" },
    { field: "lastName", headerName: "Apellido" },
    { field: "dateOfBirth", headerName: "Fecha de nacimiento" },
    { field: "hiringDate", headerName: "Fecha contratación" },
    { field: "status", headerName: "Estado" }
];

const gridOptions = {
    columnDefs: columnDefinition,
    rowData: [],
    rowSelection: "single",

    defaultColDef: {
        sortable: true,
        filter: true
    },

    onRowDoubleClicked: params => {
        ProcessDoubleClick(params);
    },

    onGridReady: params => {
        gridOptions.api = params.api;
    }
};

function ProcessDoubleClick(params) {
    let view = new EmployeeList();
    view.GetEmployeeDetails(params.data);
}

document.addEventListener('DOMContentLoaded', () => {
    const gridDiv = document.querySelector('#myGrid');
    agGrid.createGrid(gridDiv, gridOptions);
});