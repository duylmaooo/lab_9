import fptLogo from './fpt.jpg';

function Header() {
  return (
    <div style={styles.img}>
      <img src={fptLogo} alt="FPT Logo" />
    </div>
  );
}

function Menu() {
  return (
    <nav style={styles.menu}>
      <a href="#" style={styles.menuLink}>Home</a>
      <a href="#" style={styles.menuLink}>About</a>
      <a href="#" style={styles.menuLink}>Contact</a>
    </nav>
  );
}

function Content() {
  return (
    <div style={styles.content}>
      <div style={styles.title}>
        <h1>About</h1>
        <p>This is the about section of the website.</p>
      </div>
      <div style={styles.title}>
        <h1>Contact</h1>
        <p>For any inquiries, please contact us at example@example.com</p>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2023 Website. All rights reserved.</p>
    </footer>
  );
}

function B6() {
  return (
    <div style={styles.body}>
      <Header />
      <Menu />
      <Content />
      <Footer />
    </div>
  );
}

const styles = {
  body: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    margin: 0,
  },
  img: {
    backgroundColor: 'orange',
    textAlign: 'center',
    padding: '30px',
  },
  menu: {
    backgroundColor: 'orange',
    padding: '2px',
    textAlign: 'center',
  },
  menuLink: {
    marginRight: '20px',
    textDecoration: 'none',
    color: 'white',
  },
  content: {
    flex: 1,
  },
  title: {
    textAlign: 'center',
    padding: '20px',
  },
  footer: {
    backgroundColor: 'rgb(226, 180, 95)',
    textAlign: 'center',
    padding: '20px',
    width: '100%',
  },
};

export default B6;