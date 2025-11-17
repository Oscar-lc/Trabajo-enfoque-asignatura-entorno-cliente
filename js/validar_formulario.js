  
  // ****************** VALIDAMOS FORMULARIO ******************************** 
    // Validamos campo fecha 
    function validarFecha(){          
        if(fecha_cita.value === "") {       
        alert("En el campo fecha cita no puede quedar vacío");
        fecha_cita.focus();
        return false;
        }

        let hoy = new Date();
    
        let fechaUsuario = new Date(fecha_cita.value);

        if(fechaUsuario < hoy){            
            alert("La fecha no puede ser anterior a hoy");
            fecha_cita.focus();
            return false;
        }

        return true;
    }    
    


    // Validar nombre
    function validarNombre(){
        if(nombre.value === ""){
            alert("El campo nombre no puede quedar vacío");
            nombre.focus();
            return false;
        }

        if(!isNaN(nombre.value)){
            alert("En el campo nombre no puede ser un número");
            nombre.focus();
            return false;
        }

        if(!/^[a-zA-ZÀ-ÿ\s]+$/.test(nombre.value)) {
            alert("El nombre solo puede contener letras y espacios");
            nombre.focus();
            return false;
        }

        if(nombre.value.length < 2 || nombre.value.length > 30){
            alert("El nombre debe tener entre 2 y 30 carácteres");
            nombre.focus();
            return false;
        }

        return true;

    }

  

    // Validar apellidos
    function validarApellidos(){
        if(apellidos.value === ""){
            alert("El campo apellido no puede quedar vacío");
            apellidos.focus();
            return false;
        }

        if(!isNaN(apellidos.value)){
            alert("En el campo apellido no puede ser un número");
            apellidos.focus();
            return false;
        }

        if(!/^[a-zA-ZÀ-ÿ\s]+$/.test(apellidos.value)) {
            alert("El apellido solo puede contener letras y espacios");
            apellidos.focus();
            return false;
        }

        if(apellidos.value.length < 2 || apellidos.value.length > 60){
            alert("El apellido debe tener entre 2 y 30 carácteres");
            apellidos.focus();
            return false;
        }

        return true;

    }

   

    // Validar DNI
    function validarDNI(){
           if(dni.value === ""){
            alert("El campo dni no puede quedar vacío");
            dni.focus();
            return false;
        }

        return true;
     
    }
    
 

    // Validar ID
    function validarID(){
        if(id.value == ""){
            alert("El campo id no puede quedar vacío");
            id.focus();
            return false;
        }
        // capturamos las citas del localStorage
        let clientesActualizados = JSON.parse(localStorage.getItem("citas")) || [];
         
        // Si el id elegido en el formulario coincide con otro id de alguna cita ya guardada
        // en la tabla sale mensaje indicanco que ese id no se puede elegir
        if(clientesActualizados.some(c => c.id == id.value)){
            alert("El id no puede coincidir con el de otro cliente");
            id.focus;
            return false;
        } // some() método de arrays que verifica si al menos un elemento cumple la condición

        return true;

    }

 
    // Validar fecha de nacimiento
     function validarFechaNacimiento(){          
        if(fecha_nacimiento.value === "") {       
        alert("El campo fecha de nacimiento no puede quedar vacío");
        fecha_nacimiento.focus();
        return false;
        }

        let hoy = new Date();
    
        let fechaUsuario = new Date(fecha_nacimiento.value);

        if(fechaUsuario > hoy){            
            alert("La fecha de nacimiento no puede ser posterior a hoy");
            fecha_nacimiento.focus();
            return false;
        }

        return true;
    }    

 
   
