import React from 'react'
import { ListGroup } from 'react-bootstrap'

const Cart = () => {
  return (
    <div>
        <h4>🛒 Cart</h4>
        <ListGroup>
            <ListGroup.Item>
                Product 1
            </ListGroup.Item>
            <ListGroup.Item>
                Total : $ 100
            </ListGroup.Item>
        </ListGroup>
    </div>
  )
}

export default Cart