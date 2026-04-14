let datatable;
let datatableisinitialized = false;

const datatableoptions = {
    columnDefs:[ {className:"centered",targets:[0,1,2,3,4,5,6]},
    { orderable: false, targets: [5,6]}],
    pageLength: 3,
    destroy: true,
    language: {
        LengthMenu: "Mostrar _MENU_ registros por página", 
        zeroRecords: "Ningún usuario encontrado", 
        info: "Mostrando de _START_ a _END_ de un total de _TOTAL registros", 
        infoEmpty: "Ningún usuario encontrado", 
        infoFiltered: "(filtrados desde _MAX_ registros totales)",
        search: "Buscar:",
        LoadingRecords: "Cargando ... ",
        paginate: {
            first: "Primero",
            last: "Último", 
            next: "Siguiente",
            previous: "Anterior"
        }
    }
};

const initdatatable = async() =>{
    if(datatableisinitialized) {
        datatable.destroy();
    }

    await listarusuarios();

    datatable = $("#datatable_useers").DataTable(datatableoptions);

    datatableisinitialized = true;
};


const listarusuarios = async () =>{
    try {
        const respuesta = await fetch (
            "https://jsonplaceholder.typicode.com/users"
        );
        const user = await respuesta.json();
     // console.log(users);
     let content ="";
     user.forEach((user,index)=>{
        content += `
        <tr>
            <td>${index + 1} </td>
            <td>${user.name} </td>
            <td>${user.email} </td>
            <td>${user.address.city} </td>
            <td>${user.company.name} </td>
            <td><i class="fa-solid fa-check" style="color: green;"></i></td>
            <td>
                <button class="btn btn-sm btn-primary"><i class="fa-solid fa-pencil"></i></button>
                <button class="btn btn-sm btn-danger"><i class="fa-solid fa-trash-can"></i></button>

                </td>
        </tr>`;

     });
     
     tablebody_users.innerHTML = content;





    } catch (error) {
        alert(error);
        
    }
};

window.addEventListener("load", initdatatable);
//await listarusuarios();
