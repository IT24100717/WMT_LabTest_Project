import { useState } from "react";

function ItemForm({ initialValues, onSubmit, submitText }) {
  const [formData, setFormData] = useState(
    initialValues || {
      name: "",
      category: "",
      price: "",
      description: "",
      imageUrl: "",
      discount: "",
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: Number(formData.price),
      discount: Number(formData.discount) || 0,
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{submitText}</h2>

      <label>Item Name</label>
      <input name="name" value={formData.name} onChange={handleChange} required />

      <label>Category</label>
      <input name="category" value={formData.category} onChange={handleChange} required />

      <label>Price (Rs.)</label>
      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        required
        min="0"
        step="0.01"
      />

      <label>Discount (%)</label>
      <input
        type="number"
        name="discount"
        value={formData.discount}
        onChange={handleChange}
        min="0"
        max="100"
        placeholder="0 – 100"
      />

      <label>Description</label>
      <textarea
        name="description"
        rows="4"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <label>Image URL</label>
      <input
        name="imageUrl"
        value={formData.imageUrl}
        onChange={handleChange}
        placeholder="https://example.com/image.jpg"
      />

      {/* Live preview */}
      {formData.imageUrl && (
        <div className="image-preview-wrapper">
          <img
            src={formData.imageUrl}
            alt="Preview"
            className="image-preview"
            onError={(e) => { e.target.style.display = "none"; }}
            onLoad={(e) => { e.target.style.display = "block"; }}
          />
        </div>
      )}

      <button className="btn primary" type="submit">{submitText}</button>
    </form>
  );
}

export default ItemForm;