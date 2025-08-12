import React from 'react'
import { ListGroup , Badge } from 'react-bootstrap'

const Cart = ({items}) => {

  const totalPrice = items.reduce((sum , item) => sum + item.price , 0)
  
  return (
    <div>
        <h4>🛒 Cart</h4>
        {
        items.length === 0 ? 
        
        (
            <p>Your cart is empty</p>
        )
        
        :

        (
          <ListGroup>
            {
              items.map((product , index) => (
              <ListGroup.Item key={index}>
                {product.title} <Badge bg='secondary'> $ {product.price} </Badge>
             </ListGroup.Item>
              ))
            }
           
          </ListGroup>
        )
      }
            <ListGroup.Item>
                Total : $ {totalPrice}
            </ListGroup.Item>
      
    </div>
  )
}

export default Cart