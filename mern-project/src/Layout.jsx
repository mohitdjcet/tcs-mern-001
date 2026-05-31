function Layout({children}){
    return(
        <>
        <header style={{background:"blue"}}>
            Header
        </header>

        <main>
            {children}
        </main>

        <footer style={{background:"blue"}}>
            Footer
        </footer>
        </>
    )
}

export default Layout