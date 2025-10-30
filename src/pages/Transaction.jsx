import React,{ useState } from 'react'
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import TransactionTable from "../components/TransactionTable";
import TransactionModal from "../components/TransactionModal";

const Transaction = () => {
  const [show, setShow] = useState(false);
    //close the modal
    const handleClose = () => setShow(false);
    //show the modal
    const handleShow = () => setShow(true);
  return (
     <div className="mx-3 my-3">
      <Breadcrumb>
        <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>transaction</Breadcrumb.Item>
      </Breadcrumb>
      {/* title of the page */}
      <div className="mb-4">
        <h3>list of transaction</h3>
      </div>
      {/* Add Butoon*/}
      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-3">
            <Button variant="success" onClick={() => handleShow()}>
              {" "}
              Add Transaction{" "}
            </Button>
          </div>
        </Col>
      </Row>
      <UserTable />
      <UserModal show={show} handleClose={handleClose} />
    </div>
  )
}

export default Transaction