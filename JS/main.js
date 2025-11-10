document.addEventListener("DOMContentLoaded", function() {
  
 
  const form = document.getElementById("contact-form");
  const statusDiv = document.getElementById("form-status");

  if (form) {
    form.addEventListener("submit", function(event) {
      event.preventDefault(); 

     
      emailjs.sendForm("service_coog9yn", "template_o38bukf", this)
        .then(function() {
          statusDiv.innerHTML = "<div class='alert alert-success mt-3'>✅ ¡Mensaje enviado con éxito! Gracias por contactarme.</div>";
          form.reset(); 
        }, function(error) {
          statusDiv.innerHTML = "<div class='alert alert-danger mt-3'>❌ Ocurrió un error: " + JSON.stringify(error) + "</div>";
        });
    });
  }

});
