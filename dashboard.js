import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.2/firebase-app.js";
import {
    getAuth,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.5.2/firebase-auth.js";
import {
    getFirestore,
    collection,
    addDoc,
    getDocs,
    deleteDoc,
    doc,
    setDoc,
    getDoc
} from "https://www.gstatic.com/firebasejs/10.5.2/firebase-firestore.js";
import Swal from "https://cdn.jsdelivr.net/npm/sweetalert2@11/+esm";

const firebaseConfig = {
    apiKey: "AIzaSyAeQZD8NwDNygOUQ5KZvhs4QhAa8Is8OLQ",
    authDomain: "wasiqali23-8328d.firebaseapp.com",
    projectId: "wasiqali23-8328d",
    storageBucket: "wasiqali23-8328d.firebasestorage.app",
    messagingSenderId: "742547271334",
    appId: "1:742547271334:web:2337332fc8c4084bea8e67",
    measurementId: "G-QW4MS5HWY8"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const saveProductBtn = document.getElementById("saveProductBtn");
const logoutBtn = document.getElementById("logoutBtn");
let editingProductId = null;

onAuthStateChanged(auth, (user) => {
    if (!user) return (location.href = "index.html");

    logoutBtn.onclick = () =>
        signOut(auth).then(() => location.href = "index.html");

    fetchProducts();
});

saveProductBtn.onclick = async () => {
    const image = document.getElementById("productImage").value.trim();
    const name = document.getElementById("productName").value.trim();
    const desc = document.getElementById("productDesc").value.trim();
    const price = document.getElementById("productPrice").value.trim();

    if (!image || !name || !desc || !price) {
        Swal.fire({
            icon: "warning",
            title: "All fields are required",
        });
        return;
    }

    if (editingProductId) {
        const productRef = doc(db, "products", editingProductId);
        await setDoc(productRef, { image, name, desc, price });
        editingProductId = null;

        Swal.fire({
            icon: "success",
            title: "Product Updated",
            timer: 1500,
            showConfirmButton: false
        });
    } else {
        await addDoc(collection(db, "products"), { image, name, desc, price });

        Swal.fire({
            icon: "success",
            title: "Product Added",
            timer: 1500,
            showConfirmButton: false
        });
    }

    document.getElementById("productImage").value = "";
    document.getElementById("productName").value = "";
    document.getElementById("productDesc").value = "";
    document.getElementById("productPrice").value = "";

    const modal = bootstrap.Modal.getInstance(document.getElementById("addProductModal"));
    modal.hide();

    fetchProducts();
};

const fetchProducts = async () => {
    const productList = document.getElementById("productList");
    productList.innerHTML = "";
    const snapshot = await getDocs(collection(db, "products"));
    snapshot.forEach(docSnap => {
        const data = docSnap.data();
        productList.innerHTML += `
      <div class="col-md-4 mb-3">
        <div class="card">
          <img src="${data.image}" class="card-img-top" style="height:200px;object-fit:cover;">
          <div class="card-body">
            <h5>${data.name}</h5>
            <p>${data.desc}</p>
            <p><strong>Price:</strong> Rs. ${data.price}</p>
            <button class="btn btn-warning btn-sm me-2" onclick="editProduct('${docSnap.id}')">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteProduct('${docSnap.id}')">Delete</button>
          </div>
        </div>
      </div>
    `;
    });
};

window.deleteProduct = async (id) => {
    await deleteDoc(doc(db, "products", id));
    Swal.fire({
        icon: "success",
        title: "Product Deleted",
        timer: 1200,
        showConfirmButton: false
    });
    fetchProducts();
};

window.editProduct = async (id) => {
    const productRef = doc(db, "products", id);
    const productSnap = await getDoc(productRef);
    const data = productSnap.data();

    document.getElementById("productImage").value = data.image;
    document.getElementById("productName").value = data.name;
    document.getElementById("productDesc").value = data.desc;
    document.getElementById("productPrice").value = data.price;

    editingProductId = id;

    const modal = new bootstrap.Modal(document.getElementById("addProductModal"));
    modal.show();
};

