import React, { useEffect, useState } from 'react'
import { Button, TextField, Typography, Dialog, DialogTitle, DialogContent, DialogActions, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import { Col, Form, Row } from 'react-bootstrap';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import '../index.css';
import { useAppContext } from '../components/context/context';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
        padding: theme.spacing(2),
    },
    '& .MuiDialogActions-root': {
        padding: theme.spacing(1),
    },
}));


function ViewModal({ data }) {

    const [open, setOpen] = useState();
    const [selectedCard, setSelectedCard] = useState();
    const [showtrades, setShowTrades] = useState([]);

    const { tradedata } = useAppContext();

    useEffect(() => {
        setOpen(data.open)
        setSelectedCard(data.selectedCard)
    }, [data])

    let handleClose = data.handleClose;

    // data table 

    useEffect(() => {

        if (tradedata.length > 0 && selectedCard) {
            let filterData = tradedata.filter((item) => item.closetime == selectedCard);
            setShowTrades(filterData);
            // console.log("tradedataaaa" , filterData)
        }

    }, [tradedata, selectedCard])

    return (
        <BootstrapDialog
            // onClose={handleClose}
            aria-labelledby="customized-dialog-title"
            open={open}
            PaperProps={{
                sx: {
                    width: '700px',
                    height: '500px',
                    maxWidth: 'none',
                    //   backgroundColor: "rgb(0 0 0 / 0.1)",
                }
            }}
        >
            <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
                Modal View - {selectedCard}
            </DialogTitle>
            <IconButton
                aria-label="close"
                onClick={handleClose}
                sx={(theme) => ({
                    position: 'absolute',
                    right: 8,
                    top: 8,
                    color: theme.palette.grey[500],
                })}
            >
                <CloseIcon />
            </IconButton>
            <DialogContent dividers>
                <div class="card">
                    <div class="card-header d-flex align-items-center">
                        <Col xs={8} sm={8} md={8}>
                            <h6 class="p-1 m-0" style={{ marginLeft: "2%" }}>Quote</h6>
                        </Col>
                        <Col xs={4} sm={4} md={4} className='d-flex align-items-center'>
                            <Col xs={4} sm={4} md={4}>
                                <h6 class="p-1 m-0" >Quote  :</h6>
                            </Col>
                            <Col xs={4} sm={4} md={4}>
                                <h6 class="p-1 m-0" >00</h6>
                            </Col>
                        </Col>
                    </div>

                    <div class="card-body">
                        <div class="table-responsive mb-3">
                            <table className="table table-hover">
                                <thead>
                                    <tr>
                                        <td className='th'>#</td>
                                        <td className='th'>Symbol</td>
                                        <td className='th'>Type</td>
                                        <td className='th'>Lot</td>
                                        <td className='th'>Pnl</td>
                                        <td className='th'>Entry</td>
                                        <td className='th'>Exit</td>
                                        <td className='th'>Reason</td>
                                        <td className='th'>Entry date</td>
                                        <td className='th'>Exit date</td>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        showtrades.length > 0 ?
                                            showtrades.map((item) =>
                                                <tr>
                                                    <td>{item.id}</td>
                                                    <td>{item.symbol}</td>
                                                    <td>{item.tradetype}</td>
                                                    <td>{item.lotsize}</td>
                                                    <td>{item.pnl}</td>
                                                    <td>{item.entryprice}</td>
                                                    <td>{item.exitprice}</td>
                                                    <td>{item.exitreason}</td>
                                                    <td>{item.opentime}</td>
                                                    <td>{item.closetime}</td>
                                                </tr>
                                            )
                                            :
                                            <tr>
                                                <td colSpan={10} style={{ textAlign: 'center' }} className='th'>
                                                    Data not available
                                                </td>
                                            </tr>
                                    }
                                </tbody>
                            </table>
                        </div>

                        <Form>
                            <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                                <Form.Control as="textarea" disabled />
                            </Form.Group>
                        </Form>
                    </div>
                </div>
            </DialogContent>

            <DialogActions>
                <Button autoFocus onClick={handleClose}>
                    Save changes
                </Button>
            </DialogActions>
        </BootstrapDialog>
    )
}

export default ViewModal