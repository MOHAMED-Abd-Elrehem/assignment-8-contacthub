var container = document.getElementById("rowData");
var nameInput = document.getElementById("fullName");
var phoneInput = document.getElementById("phoneNumber");
var emailInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupOption = document.getElementById("group");
var textArea = document.getElementById("notes");
var isFavorite = document.getElementById("isFavorite");
var isEmergency = document.getElementById("isEmergency");
var checkBtn = document.getElementById("updateContactBtn");
var saveBtn = document.getElementById("saveContactBtn");
var searchInput = document.getElementById("searchInput");
var totaleContancts = document.getElementById("totalContacts");
var fav = document.getElementById("favoritesCount");
var favIcone = document.querySelector(".favorite");
var favoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");

var emergencyCount = document.getElementById("emergencyCount");
var contacts = localStorage.getItem("contact")
  ? JSON.parse(localStorage.getItem("contact"))
  : [];

function addContact() {
  var okName = isContactValid(/^[\p{L}][\p{L} .'-]{1,39}$/u, nameInput);
  var okPhone = isContactValid(/^(?:\+20|0020|0)?1[0125][0-9]{8}$/, phoneInput);
  var okEmail = isContactValid(
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/,
    emailInput,
  );

  if (!(okName && okPhone && okEmail)) return;

  var contactInfo = {
    name: nameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
    addreess: addressInput.value,
    Options: groupOption.value,
    textArea: textArea.value,
    favorite: isFavorite.checked,
    emergency: isEmergency.checked,
  };

  contacts.push(contactInfo);
  localStorage.setItem("contact", JSON.stringify(contacts));
  Swal.fire({ title: "Contact Saved", icon: "success", timer: 1500 });
  displayContacts();
  resetData()
}

function displayContacts(list = contacts) {
  var cartona = "";

  for (var i = 0; i < list.length; i++) {
    var contact = list[i];
    var realIndex = contacts.indexOf(contact);
    cartona += ` 
  <div class="col-md-6" id="contactHolder">
  <div class="contact-card">
                <div class="contact-header">
                  <div class="contact-avatar bg-danger">
                    ${contact.name.slice(0, 2).toUpperCase()}
                    </div>
                  <div class="contact-info">
                  <h4>${contact.name}</h4>
                  </div>
                </div>
                <div class="contact-details">
                  <div class="contact-detail phone">
                  <i class="fas fa-phone"></i>
                    <span>${contact.phone}</span>
                    </div>
                  <div class="contact-detail email">
                    <i class="fas fa-envelope"></i>
                    <span>${contact.email}</span>
                  </div>
                  <div class="contact-detail address">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${contact.addreess}</span>
                  </div>
                </div>
                <div class="contact-tags">
                <span class="tag other">${contact.Options}</span>
                </div>
                <div class="contact-actions">
                <button class="contact-action call" title="Call">
                    <i class="fas fa-phone"></i>
                  </button>
                  <button class="contact-action email" title="Email">
                    <i class="fas fa-envelope"></i>
                    </button>
                  <button onclick="toggleFlag(${realIndex}, 'favorite',)"
                      class="contact-action favorite ${contact.favorite ? "active" : ""}" title="Favorite">
                    <i class="${contact.favorite ? "fas" : "far"} fa-star"></i>
                  </button>
                  <button onclick="toggleFlag(${realIndex}, 'emergency',)"
                    class="contact-action emergency ${contact.emergency ? "active" : ""}" title="Emergency">
                      <i class="${contact.emergency ? "fas" : "far"} fa-heart"></i>
                  </button>
                  <button onClick="setDataContact(${realIndex})" class="contact-action" title="Edit">
                    <i class="fas fa-edit"></i>
                  </button>
                  <button onclick="removeContact(${realIndex})" class="contact-action delete" title="Delete">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
              </div>
              `;
  }
  if (cartona === "") {
    cartona = `
      <div class="col-12">
        <p class="alert alert-warning text-center">No contacts found</p>
      </div>`;
  }

  container.innerHTML = cartona;
  totaleContancts.textContent = contacts.length;
  renderFavorites();
  renderEmergency();
}

function removeContact(index) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (!result.isConfirmed) return;

      contacts.splice(index, 1);
      localStorage.setItem("contact", JSON.stringify(contacts));
      displayContacts();
    
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success",
    });
  });
}
displayContacts();

var updatedindex = 0;
function setDataContact(i) {
  updatedindex = i;
  nameInput.value = contacts[i].name;
  phoneInput.value = contacts[i].phone;
  emailInput.value = contacts[i].email;
  addressInput.value = contacts[i].addreess;
  groupOption.value = contacts[i].Options;

  saveBtn.classList.add("d-none");
  checkBtn.classList.remove("d-none");
}

function upDateContact() {
  contacts[updatedindex].name = nameInput.value;
  contacts[updatedindex].phone = phoneInput.value;
  contacts[updatedindex].email = emailInput.value;
  contacts[updatedindex].addreess = addressInput.value;
  contacts[updatedindex].Options = groupOption.value;
  localStorage.setItem("contact", JSON.stringify(contacts));

  checkBtn.classList.add("d-none");
  saveBtn.classList.remove("d-none");
  displayContacts();
  resetData()
}

function searchContact() {
  var serchValue = searchInput.value;
  var filterContact = [];
  for (var i = 0; i < contacts.length; i++) {
    if (
      contacts[i].name.toLowerCase().includes(serchValue.toLowerCase()) ||
      contacts[i].phone.toLowerCase().includes(serchValue.toLowerCase()) ||
      contacts[i].email.toLowerCase().includes(serchValue.toLowerCase())
    ) {
      filterContact.push(contacts[i]);
    }
  }
  displayContacts(filterContact);
}

function resetData() {
  nameInput.value = "";
  phoneInput.value = "";
  emailInput.value = "";
  addressInput.value = "";
  groupOption.value = "";

  nameInput.classList.remove("is-valid");
  phoneInput.classList.remove("is-valid");
  emailInput.classList.remove("is-valid");
}
function toggleFlag(index, flag) {
  contacts[index][flag] = !contacts[index][flag];
  localStorage.setItem("contact", JSON.stringify(contacts));
  displayContacts();
}
function renderFavorites() {
  var html = "";
  var count = 0;

  for (var i = 0; i < contacts.length; i++) {
    var c = contacts[i];
    if (!c.favorite) continue;
    count++;
    html += `
      <div class="sidebar-contact-card">
        <div class="sidebar-contact-avatar" style="background: #3b82f6">
          ${c.name.slice(0, 2).toUpperCase()}
        </div>
        <div class="sidebar-contact-info">
          <h5>${c.name}</h5>
          <p>${c.phone}</p>
        </div>
        <button class="sidebar-call-btn favorites-call">
          <i class="fas fa-phone"></i>
        </button>
      </div>`;
  }

  favoritesList.innerHTML = html;
  fav.textContent = count;
}
function renderEmergency() {
  var html = "";
  var count = 0;

  for (var i = 0; i < contacts.length; i++) {
    var c = contacts[i];
    if (!c.emergency) continue;
    count++;
    html += `
      <div class="sidebar-contact-card">
        <div class="sidebar-contact-avatar" style="background: #3b82f6">
          ${c.name.slice(0, 2).toUpperCase()}
        </div>
        <div class="sidebar-contact-info">
          <h5>${c.name}</h5>
          <p>${c.phone}</p>
        </div>
        <button class="sidebar-call-btn emergency-call">
          <i class="fas fa-phone"></i>
        </button>
      </div>`;
  }

  emergencyList.innerHTML = html;
  emergencyCount.textContent = count;
}

function isContactValid(regex, input) {
  if (regex.test(input.value)) {
    input.classList.remove("is-invalid");
    input.classList.add("is-valid");
    return true;
  } else {
    input.classList.remove("is-valid");
    input.classList.add("is-invalid");
    return false;
  }
}
