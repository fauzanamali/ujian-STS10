import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, deleteItem } from "./inventorySlice";

function Inventory() {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");

  const dispatch = useDispatch();
  const items = useSelector((state) => state.inventory.items);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !quantity) return;

    dispatch(addItem({
      name,
      quantity: Number(quantity),
    }));

    setName("");
    setQuantity("");
  };

  return (
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      <h2>📦 Inventory Masjid</h2>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nama Barang"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />

        <input
          type="number"
          placeholder="Kuantitas"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <br /><br />

        <button type="submit">Tambah</button>
      </form>

      <hr />

      {/* LIST */}
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} - {item.quantity}
            <button onClick={() => dispatch(deleteItem(item.id))}>
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Inventory;