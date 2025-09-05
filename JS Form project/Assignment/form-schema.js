
const schema = [
  {
    "name": "firstName",
    "label": "First Name :",
    "type": "text",
    "required": true,
    "validationType": "text"
  },
  {
    "name": "lastName",
    "label": "Last Name:",
    "type": "text",
    "required": true,
    "validationType": "text"
  },
  {
    "name": "email",
    "label": "Email:",
    "type": "text",
    "required": true,
    "validationType": "email"
  },
  {
    "name": "phoneNumber",
    "label": "Phone Number:",
    "type": "text",
    "required": true,
    "validationType": "phone",
    "validationFormat": "+92-999-9999999"
  },
  {
    "name": "status",
    "label": "Status:",
    "type": "checkBox",
    "required": true,
    "validationType": "boolean",
    "defaultValue": true
  },
  {
    "name": "gender",
    "label": "Gender:",
    "type": "radio",
    "required": true,
    "validationType": "string",
    "options": [
      "Male",
      "Female",
      "Unknown"
    ]
  },
  {
    "name": "websiteURL",
    "label": "Website URL:",
    "type": "text",
    "required": false,
    "validationType": "url"
  }
];

const form = document.getElementById('dynamicForm');

schema.forEach(field => {
  const label = document.createElement('label');
  label.textContent = field.label;
  label.style.display="block";
  label.style.marginTop=10;
  label.style.fontWeight=700;
form.appendChild(label);

  if (field.type === "radio") {
    const wrapper = document.createElement('div');
    field.options.forEach(option => {
      const radioInput = document.createElement('input');
      radioInput.type = "radio";
      radioInput.name = field.name;
      radioInput.value = option;

      const radioLabel = document.createElement('label');
      radioLabel.style.display = "block";
      radioLabel.appendChild(radioInput);
      radioLabel.append(" " +option);

      wrapper.appendChild(radioLabel);
    });
    form.appendChild(wrapper);
  } else if (field.type === "checkBox") {
    const checkbox = document.createElement('input');
    checkbox.type = "checkbox";
    checkbox.name = field.name;
    checkbox.checked = field.defaultValue || false;
    form.appendChild(checkbox);
  } else {
    const input = document.createElement('input');
    input.type = "text";
    input.name = field.name;
    form.appendChild(input);
  }


  const error = document.createElement('span');
  error.id = `error-${field.name}`;
 error.style.color="red";
  error.style.fontSize=13.5;
  error.style.marginTop=2;
  error.style.display="block";
  form.appendChild(error);
});


const submitBtn = document.createElement('input');
submitBtn.type = "submit";
submitBtn.value = "Submit";
submitBtn.style.marginTop = "15px";
form.appendChild(submitBtn);


form.addEventListener('submit',  (e)=> {
  e.preventDefault();
  const formData = {};
  let hasError = false;

  schema.forEach(field => {
    let value = "";
    const errorSpan = document.getElementById(`error-${field.name}`);
    errorSpan.textContent = "";

    if (field.type === "radio") {
      const selected = document.querySelector(`input[name="${field.name}"]:checked`);
      value = selected ? selected.value : "";
      if (field.required && value === "") {
        errorSpan.textContent = `Gender is required.`;
        hasError = true;
      }
    } else if (field.type === "checkBox") {
      const checkbox = document.querySelector(`[name="${field.name}"]`);
      value = checkbox.checked;
      if (field.required && !value) {
        errorSpan.textContent = `Status is required.`;
        hasError = true;
      }
    } else {
      const input = document.querySelector(`[name="${field.name}"]`);
      value = input.value.trim();

      if (field.required && value === "") {
        const fieldLabel = field.label.replace(":","").trim(); // remove space 
        errorSpan.textContent = `${fieldLabel} is required.`;
        hasError = false;
      }
    }

    formData[field.name] = value;
  });

 console.log("Form Data:", formData);

});