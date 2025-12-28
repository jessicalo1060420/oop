export default function RecordList({ records, currentUser, onConfirm,title }) {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '30px', backgroundColor: '#f5f5f5' }}>
      <h2 style={{ textAlign: 'center', color: '#333', marginBottom: '30px' }}>{title}</h2>

      {records.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#777' }}>尚無紀錄</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {records.map((r, idx) => (
            <li
              key={idx}
              style={{
                backgroundColor: '#fff',
                padding: '15px 20px',
                borderRadius: '12px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}
            >
              <strong style={{ fontSize: '16px', color: '#333' }}>{r.petName}</strong>
              <span style={{ color: '#555' }}>
                類別: {r.petType} | 服務: {r.services}
              </span>
              <span style={{ color: '#777', fontSize: '14px' }}>
                預約時間: {new Date(r.date).toLocaleString()}
              </span>
              <span
                style={{
                  alignSelf: 'flex-start',
                  padding: '4px 8px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  color: '#fff',
                  backgroundColor:
                    r.status === '已確認'
                      ? '#4CAF50'
                      : r.status === '取消'
                      ? '#f44336'
                      : '#FF9800'
                }}
              >
                {r.status}
              </span>

              {/* 管理者按鈕：確認預約 */}
              {currentUser?.role === 'admin' && r.status === '待確認' && (
                <button
                  style={{
                    marginTop: '10px',
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: 'none',
                    backgroundColor: '#2196F3',
                    color: '#fff',
                    cursor: 'pointer'
                  }}
                  onClick={() => onConfirm(r)}
                >
                  確認預約
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
