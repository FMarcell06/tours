import { Modal } from 'react-responsive-modal';
import 'react-responsive-modal/styles.css';

import React from 'react'

export const MyModal = ({open,setOpen, id, name, image, price, info }) => {

  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);

  return (
    <div>
      <Modal open={open} onClose={onCloseModal} center>
        <img src={image} alt="" />
        <p>{info}</p>
        <p>Price: {price}€</p>
      </Modal>
    </div>
  )
}
