import React, { useEffect, useState } from 'react'
import { Badge, Container, Form, Nav, Navbar } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { searchProduct } from '../Redux/slice/productSlice'


function Header({ insideHome }) {
  const dispatch = useDispatch()
  const { whislist } = useSelector(state => state.whishlistReducer)
  const cart = useSelector(state => state.cartReducer)

  const [wishListCount, setWishListCount] = useState(0)
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    setWishListCount(whislist.length)
    setCartCount(cart.length)
  }, [whislist, cart])




  return (
    <>
      <Navbar expand="lg" className="bg-info fixed-top">
        <Container>
          <Navbar.Brand >
            <Link to={'/'} style={{ textDecoration: "none", fontSize: "30px", color: "yellow" }}>
              <i class="fa-solid fa-truck-fast fa-bounce"></i> E-Cart</Link>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          {insideHome && <Form.Control
            type="text"
            placeholder="Search"
            className="ms-5 w-25"
            onChange={e => dispatch(searchProduct(e.target.value.toLowerCase()))} />}
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link className='btn btn-outline-light ' >
                <Link to={'/whishlist'} style={{ color: "black", fontWeight: "bold", textDecoration: "none" }}><i class="fa-solid fa-heart text-danger"></i> Wishlist <Badge bg="success rounded ms-2">{wishListCount}</Badge></Link>
              </Nav.Link>
              <Nav.Link className='btn btn-outline-light ms-2' >
                <Link to={'/cart'} style={{ color: "black", fontWeight: "bold", textDecoration: "none" }} >
                  <i class="fa-solid fa-cart-shopping text-warning"></i> Cart
                  <Badge bg="success rounded ms-2">{cartCount}</Badge></Link>
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  )
}

export default Header
