import chefLogo from '../assets/chef100.png'
function Header () {

    return (

        <>
        <header className="myHeader">
           
                <img src={chefLogo} alt="myChef-logo" />
                <h2>ChefClaude®</h2>
            
        </header>
        </>
    )
}

export default Header;