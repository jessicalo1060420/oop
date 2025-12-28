import { useState } from "react";

export default function AppointmentForm({ onAddRecord }) {
  const [petName, setPetName] = useState("");
  const [date, setDate] = useState("");
  const [petType, setPetType] = useState("");
  const [services, setServices] = useState([]);
  const serviceOptions = ["修剪指甲", "洗澡", "毛髮修剪", "驅蟲預防"];
  const handleServiceChange = (e) => {
    const value = e.target.value;
    if (e.target.checked) {
      setServices([...services, value]);
    } else {
      setServices(services.filter((s) => s !== value));
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!petName || !date||services.length === 0) return alert("請輸入完整資料");

    const formData = {
      petName,
      petType,
      services,
      date,
    };

    // 呼叫 App.jsx 傳下來的 handler
    onAddRecord(formData);

    // 清空表單
    setPetName("");
    setDate("");
    setPetType("");
    setServices([]);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
  <form
    onSubmit={handleSubmit}
    style={{
      backgroundColor: '#f9f9f9',
      padding: '30px',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      width: '350px',
      display: 'flex',
      flexDirection: 'column',
      gap: '15px',
      fontFamily: 'Arial, sans-serif'
    }}
  >
    <h2 style={{ textAlign: 'center', color: '#333' }}>寵物預約表單</h2>

    <label>
      <h3 style={{ marginBottom: '5px', color: '#555' }}>寵物名稱</h3>
      <input
        type="text"
        placeholder="例如:球球"
        value={petName}
        onChange={(e) => setPetName(e.target.value)}
        style={{
          width: '100%',
          padding: '8px 10px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          fontSize: '14px'
        }}
      />
    </label>

    <label>
      <h3 style={{ marginBottom: '5px', color: '#555' }}>寵物類別</h3>
      <select
        value={petType}
        onChange={(e) => setPetType(e.target.value)}
        style={{
          width: '100%',
          padding: '8px 10px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          fontSize: '14px'
        }}
      >
        <option value="">請選擇</option>
        <option value="狗狗">狗狗</option>
        <option value="貓咪">貓咪</option>
        <option value="鳥">鳥</option>
        <option value="其他">其他</option>
      </select>
    </label>

    <label>
  <h3>服務內容</h3>
  {serviceOptions.map((service) => (
    <div key={service}>
      <label>
        <input
          type="checkbox"
          value={service}
          checked={services.includes(service)}
          onChange={(e) => {
            const value = e.target.value;
            if (e.target.checked) {
              setServices([...services, value]);
            } else {
              setServices(services.filter((s) => s !== value));
            }
          }}
        />
        {service}
      </label>
    </div>
  ))}
</label>


    <label>
      <h3 style={{ marginBottom: '5px', color: '#555' }}>預約時間</h3>
      <input
        type="datetime-local"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        style={{
          width: '100%',
          padding: '8px 10px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          fontSize: '14px'
        }}
      />
    </label>

    <button
      type="submit"
      style={{
        marginTop: '10px',
        padding: '10px 0',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: '#4CAF50',
        color: 'white',
        fontSize: '16px',
        cursor: 'pointer',
        transition: '0.3s'
      }}
      onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#45a049')}
      onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#4CAF50')}
    >
      預約
    </button>
  </form>
</div>

  );
}
