import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  const BASE_URL = "https://my-node-project-2-muw5.onrender.com";

  // ✅ Fetch Products
  useEffect(() => {
    axios
      .get(`${BASE_URL}/products`)
      .then((res) => setProducts(res.data))
      .catch(() => toast.error("Failed to fetch products!"));
  }, []);

  // ✅ Add Product
  const addProduct = async () => {
    if (!name.trim()) return toast.error("Please enter product name!");
    try {
      const res = await axios.post(`${BASE_URL}/products`, { name });
      setProducts([...products, res.data]);
      setName("");
      toast.success("Product added successfully!");
    } catch (error) {
      toast.error("Error adding product!");
    }
  };

  // ✅ Delete Product
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
      toast.error("Product deleted successfully!");
    } catch {
      toast.error("Error deleting product!");
    }
  };

  // ✅ Start Editing
  const startEditing = (product) => {
    setEditingId(product._id);
    setEditName(product.name);
  };

  // ✅ Cancel Editing
  const cancelEditing = () => {
    setEditingId(null);
    setEditName("");
  };

  // ✅ Save Edited Product
  const saveEdit = async (id) => {
    if (!editName.trim()) return toast.error("Name cannot be empty!");
    try {
      const res = await axios.put(`${BASE_URL}/products/${id}`, {
        name: editName,
      });
      setProducts(
        products.map((p) => (p._id === id ? { ...p, name: res.data.name } : p))
      );
      setEditingId(null);
      toast.success("Product updated successfully!");
    } catch {
      toast.error("Error updating product!");
    }
  };

  const onSubmitHandle = (e) => {
    e.preventDefault();
    addProduct();
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>🛒 Products List</h1>

      {/* Add Product Section */}
      <form onSubmit={onSubmitHandle} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={name}
          placeholder="Enter product name"
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "8px",
            border: "1px solid #ccc",
            borderRadius: "4px",
            marginRight: "10px",
          }}
        />
        <button
          // onClick={addProduct}
          style={{
            padding: "8px 12px",
            backgroundColor: "#4caf50",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Add Product
        </button>
      </form>

      {/* Product List */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {products.map((p) => (
          <li
            key={p._id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "10px",
              background: "#f4f4f4",
              padding: "10px",
              borderRadius: "4px",
            }}
          >
            {/* Edit Mode */}
            {editingId === p._id ? (
              <>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  style={{
                    flex: 1,
                    marginRight: "10px",
                    padding: "6px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
                <button
                  onClick={() => saveEdit(p._id)}
                  style={{
                    background: "#2196f3",
                    color: "white",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "4px",
                    marginRight: "5px",
                  }}
                >
                  Save
                </button>
                <button
                  onClick={cancelEditing}
                  style={{
                    background: "#9e9e9e",
                    color: "white",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "4px",
                  }}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span>{p.name}</span>
                <div style={{ display: "flex", gap: "12px" }}>
                  <EditOutlined
                    onClick={() => startEditing(p)}
                    style={{ color: "orange" }}
                  />

                  <DeleteOutlined
                    onClick={() => deleteProduct(p._id)}
                    style={{ color: "red" }}
                  />
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
