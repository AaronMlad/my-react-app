function Button() {
    const styles = {
        backgroundColor: '#007BFF',
        color: '#fff',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        display: 'block',
        margin: '20px auto',
        fontSize: '16px',
        fontWeight: 'bold',
    }
    return(
        <button className="btn" style={styles}>More!</button>
    )
}

export default Button