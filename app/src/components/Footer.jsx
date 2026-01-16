import React from 'react'
import {Container, Row, Col} from 'react-bootstrap'

function footer() {
  return (
    <>
      <footer>
        <Container>
          <Row>
            <Col className="text-center p-2">
              Copyright @copy; guvi.in
            </Col>
          </Row>
        </Container>
      </footer>
    </>
  )
}

export default footer
