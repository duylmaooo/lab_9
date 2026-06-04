

function B4() {
  return (
    <div style={styles.layout}>
      
      {/* CARD SỐ 1 */}
      <div style={styles.card}>
        <h3>Học React</h3>
        <p>Làm quen với Component và State cơ bản.</p>
        <button style={styles.btn}>Xem bài 1</button>
      </div>

      {/* CARD SỐ 2 */}
      <div style={styles.card}>
        <h3>Học NodeJS</h3>
        <p>Xây dựng server và kết nối cơ sở dữ liệu.</p>
        <button style={styles.btn}>Xem bài 2</button>
      </div>

    </div>
  );
}


const styles = {
  layout: {
    display: 'flex',       
    justifyContent: 'center', 
    gap: '20px',           
    padding: '20px'
  },
  card: {
    width: '200px',        
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '15px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif'
  },
  btn: {
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};

export default B4;