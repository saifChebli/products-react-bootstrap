import React from 'react'
import { Card , Button } from 'react-bootstrap'

const ProductCard = ({name , price , image , description}) => {
  return (
    <Card className='h-60'>
        <Card.Img src={image} />
        <Card.Title>
                {name}
        </Card.Title>
        <Card.Text>
            {description}
        </Card.Text>
        <h5 className='mb-3'>$ {price}</h5>
        <Button>
            Add to Cart
        </Button>
    </Card>
  )
}

export default ProductCard