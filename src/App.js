import React, { useState } from "react";
import PropTypes from "prop-types";

const RestaurantInfo = ({ data, onEdit }) => {
  return (
    <div style={styles.card}>
      <img src={data.image} alt={data.name} style={styles.image} />
      <h2>{data.name}</h2>
      <p>
        <strong>Адреса:</strong> {data.address}
      </p>
      <p>
        <strong>Рейтинг:</strong> ⭐ {data.rating}/5
      </p>
      <p>
        <strong>Кухня:</strong> {data.cuisine}
      </p>
      <button onClick={onEdit} style={styles.button}>
        Редагувати
      </button>
    </div>
  );
};

RestaurantInfo.propTypes = {
  data: PropTypes.shape({
    name: PropTypes.string.isRequired,
    address: PropTypes.string.isRequired,
    rating: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    cuisine: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
};

const EditRestaurantForm = ({ currentData, onSave, onCancel }) => {
  const [formData, setFormData] = useState(currentData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h3>Редагування інформації</h3>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Назва"
        style={styles.input}
      />
      <input
        name="address"
        value={formData.address}
        onChange={handleChange}
        placeholder="Адреса"
        style={styles.input}
      />
      <input
        name="rating"
        type="number"
        step="0.1"
        max="5"
        value={formData.rating}
        onChange={handleChange}
        placeholder="Рейтинг"
        style={styles.input}
      />
      <input
        name="cuisine"
        value={formData.cuisine}
        onChange={handleChange}
        placeholder="Кухня"
        style={styles.input}
      />
      <input
        name="image"
        value={formData.image}
        onChange={handleChange}
        placeholder="URL зображення"
        style={styles.input}
      />

      <div style={styles.buttonGroup}>
        <button
          type="submit"
          style={{ ...styles.button, backgroundColor: "#4CAF50" }}
        >
          Зберегти
        </button>
        <button
          type="button"
          onClick={onCancel}
          style={{ ...styles.button, backgroundColor: "#f44336" }}
        >
          Скасувати
        </button>
      </div>
    </form>
  );
};

export default function App() {
  const [isEditing, setIsEditing] = useState(false);
  const [restaurant, setRestaurant] = useState({
    name: "La Famiglia",
    address: "вул. Володимирська, 10, Київ",
    rating: 4.8,
    cuisine: "Італійська",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400",
  });

  const handleSave = (newData) => {
    setRestaurant(newData);
    setIsEditing(false);
  };

  return (
    <div style={styles.container}>
      <h1>Мій улюблений ресторан</h1>

      {isEditing ? (
        <EditRestaurantForm
          currentData={restaurant}
          onSave={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      ) : (
        <RestaurantInfo data={restaurant} onEdit={() => setIsEditing(true)} />
      )}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  card: {
    border: "1px solid #ddd",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    maxWidth: "400px",
    textAlign: "center",
  },
  image: { width: "100%", borderRadius: "8px", marginBottom: "15px" },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    width: "300px",
    border: "1px solid #ccc",
    padding: "20px",
    borderRadius: "10px",
  },
  input: { padding: "8px", borderRadius: "4px", border: "1px solid #ccc" },
  button: {
    padding: "10px 15px",
    cursor: "pointer",
    border: "none",
    borderRadius: "5px",
    color: "white",
    backgroundColor: "#007bff",
    marginTop: "10px",
  },
  buttonGroup: { display: "flex", gap: "10px", justifyContent: "center" },
};
