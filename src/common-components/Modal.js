import React, { useEffect, useState } from 'react'
import { Button, TextField, Typography, Dialog, DialogTitle, DialogContent, DialogActions, IconButton, Snackbar, Alert, MenuItem, InputLabel, FormControl, Select } from '@mui/material';
import { styled } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import { Col, Form, Row } from 'react-bootstrap';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import { useAppContext } from '../components/context/context';


const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
        padding: theme.spacing(2),
    },
    '& .MuiDialogActions-root': {
        padding: theme.spacing(1),
    },
}));

function Modal({ data }) {

    const [open, setOpen] = useState(false);
    const [selectedCard, setSelectedCard] = useState();
    const [isdateselection, setIsDateSelection] = useState(false)

    useEffect(() => {
        if (selecteddate){
            setIsDateSelection(null)
        }else{
            setOpen(data.open)
            setSelectedCard(data.selectedCard)
            const parsedDate = dayjs(data.selectedCard, 'D/M/YYYY'); // Ensure proper date format
            setCloseTime(parsedDate);
            setDisabledDates(data.disabledDates)
            setIsDateSelection(data.addtradeentry)
        }
    }, [data])

    let handleClose = data.handleClose;

    //add New record
    const [selecteddate, setSelectedDate] = useState(null);
    const [addnewrecwarning, setAddNewRecWarning] = useState(false);
    const [disabledDates, setDisabledDates] = useState([]);

    const { month, year, tradedata, setTradeData, cards, setCards } = useAppContext();

    const monthMap = {
        January: 0,
        February: 1,
        March: 2,
        April: 3,
        May: 4,
        June: 5,
        July: 6,
        August: 7,
        September: 8,
        October: 9,
        November: 10,
        December: 11,
    }

    // Convert month name to number
    const monthNumber = monthMap[month];

    const handleSelectedDate = () => {
        // console.log(`Selected date  :  ${selecteddate?.format("DD/MM/YYYY")}`)
        if (selecteddate) {
            setIsDateSelection(false);
            setOpen(true);
        } else {
            setAddNewRecWarning(true)
        }
    }

    // Select date only selected month/year
    const minDate = dayjs(new Date(year, monthNumber, 1));
    const maxDate = dayjs(new Date(year, monthNumber + 1, 0));


    const shouldDisableDate = (date) => {
        // console.log(disabledDates)
        // console.log(date)
        // return disabledDates.includes(date.date());  // Disable if the date is already present
        return disabledDates.includes(date.format('DD/MM/YYYY'));  // Compare full date
    };

    const handleAddNewDateClose = () => {
        setSelectedDate(null);
        // handleClose();
    }


    // hide and open trade inputs
    const [hidemenu, setHideMenu] = useState(true);

    const [id, setId] = useState(2);
    const [symbol, setSymbol] = useState("XAUUSD");
    const [tradetype, setTradeType] = useState("Buy");
    const [lotsize, setLotSize] = useState("0.01");
    const [entryprice, setEntryPrice] = useState("2400");
    const [exitprice, setExitPrice] = useState("2410");
    const [opentime, setOpenTime] = useState(null);
    const [closetime, setCloseTime] = useState(null);
    const [exitreason, setExitReason] = useState("Target");
    const [pnl, setPnl] = useState("10");
    const [notes, setNotes] = useState("");

    let date = selecteddate?.format("DD/MM/YYYY")


    const referenceDate = dayjs(date, 'D/M/YYYY')


    const allowedMonth = referenceDate.month(); // 0-indexed, so February is 1
    const allowedYear = referenceDate.year();

    // Compute the start and end of the same month
    const minDate1 = referenceDate.startOf('month');
    const maxDate1 = referenceDate.endOf('month');

    // show data in table
    // const [tradedata, setTradeData] = useState([]);

    // Edit mode
    const [iseditdata, setIsEditData] = useState(false);
    const [updatedataid, setUpdateDataId] = useState();

    const [age, setAge] = useState('');

    const handleChange = (event) => {
        setExitReason(event.target.value);
    };

    const addData = () => {
        // debugger
        // if (!symbol || !tradetype || !lotsize || !entryprice ||
        //     !exitprice || !opentime || !closetime || !exitreason || !pnl) {
        //     return
        // }

        let obj = {
            id: Math.random().toFixed(2),
            symbol: symbol,
            tradetype: tradetype,
            lotsize: lotsize,
            entryprice: entryprice,
            exitprice: exitprice,
            opentime: opentime.format("DD/MM/YYYY"),
            closetime: closetime.format("DD/MM/YYYY"),
            exitreason: exitreason,
            pnl: pnl
        }

        // console.log(obj)

        if (!iseditdata) {
            setTradeData([...tradedata, obj]);
        } else {
            const updatedTradeData = tradedata.map((item) => {
                if (item.id === updatedataid) {
                    return { ...tradedata, ...obj }
                } else {
                    return item
                }
            })
            setTradeData(updatedTradeData)
            setIsEditData(false);
        }
        
        if(selecteddate){
            // debugger
            let newcard = {
                    id: Math.random().toFixed(2),
                    date: selecteddate?.format("DD/MM/YYYY") ,
                    description: `This card Is for this date ${selecteddate?.format("DD/MM/YYYY")}`,
            }

            let checkavailableCard = cards.filter((item)=> item.date.includes(newcard.date))
            // console.log("...." , checkavailableCard)

            if(checkavailableCard.length === 0){
                setCards([...cards , newcard])
            }

        }

        setSymbol("");
        setTradeType("");
        setLotSize("");
        setEntryPrice("");
        setExitPrice("");
        setOpenTime(null);
        // setCloseTime(null);
        setExitReason("");
        setPnl("");

    }

    // Edit Data

    const handleEdit = (id) => {
        setIsEditData(true);
        setUpdateDataId(id);

        const record = tradedata.find(item => item.id === id);

        setSymbol(record.symbol);
        setTradeType(record.tradetype);
        setLotSize(record.lotsize);
        setEntryPrice(record.entryprice);
        setExitPrice(record.exitprice);
        setOpenTime(dayjs(record.opentime, "DD/MM/YYYY"));
        setCloseTime(dayjs(record.closetime, "DD/MM/YYYY"));
        setExitReason(record.exitreason);
        setPnl(record.pnl);

        if (hidemenu) {
            setHideMenu(false)
        }

    }

    // Delete Data

    const handleDelete = (id) => {

        let deleteRecord = tradedata.filter((item) => item.id !== id);

        setTradeData(deleteRecord);

    }

    const stopTradeEntry = () => {
        setSelectedDate(null);
        setSymbol("");
        setTradeType("");
        setLotSize("");
        setEntryPrice("");
        setExitPrice("");
        setOpenTime(null);
        setCloseTime(null);
        setExitReason("");
        setPnl("");
        handleClose();
        setHideMenu(true)
    }

    const [showtradedata, setShowTradeData] = useState([]);

    useEffect(()=>{

        if(tradedata.length>0 && selectedCard){
            let filterData = tradedata.filter((item)=> item.closetime == selectedCard);
            setShowTradeData(filterData);
            // console.log("tradedataaaa" , filterData)
        }

        if(tradedata.length > 0 && selecteddate){
            let filterData = tradedata.filter((item)=> item.closetime == selecteddate?.format("DD/MM/YYYY"));
            setShowTradeData(filterData);
            // console.log("tradedataaaa" , filterData)
        }

    },[tradedata,selectedCard,selecteddate])



    // Total table for store details

    //  Add User            [signin , signup, forget]
    //  Add year            [Year > month][id,year]
    //  Add record          [Full record ][id,symbol,trade_type,lot_size,entry_price,exit_price,trade_pnl,open_date,exit_date,exit_reason]
    //  Add notes           [Add the notes below the record + Add Description][id,notes,date]



    return (
        <>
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
                    Modal title - {selectedCard ? selectedCard : selecteddate?.format("DD/MM/YYYY")}
                </DialogTitle>
                <IconButton
                    aria-label="close"
                    onClick={stopTradeEntry}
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
                    <Typography gutterBottom>
                        <div className="container-fluid">

                            {
                                showtradedata && showtradedata.length !== 0 &&

                                <div class="card mb-4">
                                    <div class="card-header d-flex align-items-center">
                                        <Col xs={6} sm={8} md={8}>
                                            <h6 className='p-1 m-0' style={{ marginLeft: "2%", }}>Quote</h6>
                                        </Col>
                                        <Col xs={6} sm={4} md={4} className='d-flex align-items-center'>
                                            <Col xs={7} sm={4} md={4}>
                                                <h6 class="p-1 m-0" >Quote  :</h6>
                                            </Col>
                                            <Col xs={5} sm={4} md={4}>
                                                <h6 class="p-1 m-0">00</h6>
                                            </Col>
                                        </Col>
                                    </div>
                                    <div class="card-body">
                                        <div class="table-responsive">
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
                                                        <td className='th'>Entry date</td>
                                                        <td className='th'>Exit date</td>
                                                        <td className='th'>Reason</td>
                                                        <td className='th'>Edit</td>
                                                        <td className='th'>Delete</td>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {
                                                        showtradedata.map((item, index) => (
                                                            <tr key={index} style={{ alignItems: "center" }}>
                                                                <td scope="row">{item.id}</td>
                                                                <td>{item.symbol}</td>
                                                                <td>{item.tradetype}</td>
                                                                <td>{item.lotsize}</td>
                                                                <td>{item.pnl}</td>
                                                                <td>{item.entryprice}</td>
                                                                <td>{item.exitprice}</td>
                                                                <td>{item.opentime}</td>
                                                                <td>{item.closetime}</td>
                                                                <td>{item.exitreason}</td>
                                                                <td>
                                                                    <Button variant="outlined" color="info" size='small' onClick={() => handleEdit(item.id)}>Edit</Button>
                                                                </td>
                                                                <td>
                                                                    <Button variant="outlined" color="error" size='small' onClick={() => handleDelete(item.id)}>Delete</Button>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    }
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            }

                            {
                                hidemenu === false ?

                                    <>
                                        <Row>
                                            <Col className="mb-2" xs={12} sm={6} md={4}>
                                                <TextField fullWidth label="Symbol" variant="outlined" size="small" value={symbol} onChange={(e) => setSymbol(e.target.value)} />
                                            </Col>
                                            <Col className="mb-2" xs={12} sm={6} md={4}>
                                                <TextField fullWidth label="Buy / Sell" variant="outlined" size="small" value={tradetype} onChange={(e) => setTradeType(e.target.value)} />
                                            </Col>
                                            <Col className="mb-2" xs={12} sm={6} md={4}>
                                                <TextField fullWidth label="Lot Size" variant="outlined" size="small" value={lotsize} onChange={(e) => setLotSize(e.target.value.replace(/\D/g, ''))} />
                                            </Col>
                                        </Row>

                                        <Row>
                                            <Col className="mb-2" xs={12} sm={6} md={4}>
                                                <TextField fullWidth label="Entry Price" variant="outlined" size="small" value={entryprice} onChange={(e) => setEntryPrice(e.target.value.replace(/\D/g, ''))} />
                                            </Col>
                                            <Col className="mb-2" xs={12} sm={6} md={4}>
                                                <TextField fullWidth label="Exit Price" variant="outlined" size="small" value={exitprice} onChange={(e) => setExitPrice(e.target.value.replace(/\D/g, ''))} />
                                            </Col>
                                            <Col className="mb-2" xs={12} sm={6} md={4}>
                                                <TextField fullWidth label="Pnl" variant="outlined" size="small" value={pnl} onChange={(e) => setPnl(e.target.value.replace(/\D/g, ''))} />
                                                {/* <TextField fullWidth label="Exit Reason" variant="outlined" size="small" value={exitreason} onChange={(e) => setExitReason(e.target.value)} /> */}
                                            </Col>
                                        </Row>

                                        <Row style={{ gap: "10px", justifyContent: "center", alignItems: "center" }}>
                                            <Col className="mb-2" xs={12} sm={6} md={4}>
                                                <FormControl sx={{ m: 1, minWidth: 160 }} size="small">
                                                    <InputLabel id="demo-simple-select-helper-label">Exit Reason</InputLabel>
                                                    <Select
                                                        labelId="demo-simple-select-helper-label"
                                                        id="demo-simple-select-helper"
                                                        value={exitreason}
                                                        label="Exit Reason"
                                                        onChange={handleChange}
                                                    >
                                                        <MenuItem value="">
                                                            <em>None</em>
                                                        </MenuItem>
                                                        <MenuItem value="Target">Target</MenuItem>
                                                        <MenuItem value="Stop Loss">Stop Loss</MenuItem>
                                                        <MenuItem value="Break Even">Break Even</MenuItem>
                                                    </Select>
                                                </FormControl>

                                            </Col>
                                            <Col className="mb-2" xs={12} sm={6} md={4}>
                                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                    <DatePicker
                                                        label="Open Time"
                                                        format="DD/MM/YY"
                                                        value={opentime ? dayjs(opentime) : null}
                                                        onChange={(value) => setOpenTime(value)}
                                                        slotProps={{
                                                            textField: {
                                                                fullWidth: true,
                                                                size: 'small',
                                                                variant: 'outlined',
                                                            },
                                                        }}
                                                    />
                                                </LocalizationProvider>
                                            </Col>
                                            <Col className="mb-3" xs={12} sm={6} md={4}>
                                                <LocalizationProvider dateAdapter={AdapterDayjs}>
                                                    {/* <DatePicker
                                                        disabled
                                                        // label="Close Time"
                                                        value={closetime ? dayjs(closetime) : null}
                                                        // onChange={(newValue) => setCloseTime(newValue)}
                                                        format="DD/MM/YY"
                                                        minDate={minDate1}
                                                        maxDate={maxDate1}
                                                        slotProps={{
                                                            textField: {
                                                                fullWidth: true,
                                                                size: 'small',
                                                                variant: 'outlined',
                                                            },
                                                        }}
                                                    /> */}
                                                    <DatePicker
                                                        label="Close Time"
                                                        value={closetime}
                                                        onChange={(newValue) => setCloseTime(newValue)}
                                                        format="DD/MM/YY"
                                                        disabled
                                                        slotProps={{
                                                            textField: {
                                                                fullWidth: true,
                                                                size: 'small',
                                                                variant: 'outlined',
                                                            },
                                                        }}
                                                    />
                                                </LocalizationProvider>
                                            </Col>
                                        </Row>

                                    </> : ""
                            }



                            <div className='d-flex align-items-center justify-content-center'>
                                {
                                    hidemenu === true ?
                                        <Button variant="contained" className='m-2 mb-3' style={{ backgroundColor: "" }} onClick={() => setHideMenu(false)}>  Add Data  </Button>
                                        :
                                        <>
                                            <Button variant="contained" className='m-2 mb-3' style={{ backgroundColor: "" }} onClick={() => addData()}> {iseditdata ? "Update Data" : "Add"}</Button>
                                            <Button variant="contained" className='m-2 mb-3' style={{ backgroundColor: "" }} onClick={() => setHideMenu(true)}>  hide Menu  </Button>
                                        </>

                                }
                            </div>

                            {/* <Form> */}
                            <Form.Group className="mb-3">
                                <Form.Control as="textarea"
                                    placeholder='Write your opinion about your trades ...'
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    rows={7} />
                            </Form.Group>
                            {/* </Form> */}
                        </div>
                    </Typography>
                </DialogContent>

                <DialogActions>
                    <Button autoFocus onClick={handleClose}>
                        Save changes
                    </Button>
                </DialogActions>
            </BootstrapDialog>
            <BootstrapDialog
                // onClose={handleAddNewDateClose}
                aria-labelledby="customized-dialog-title"
                open={isdateselection}
                PaperProps={{
                    sx: {
                        width: '400px',
                        height: '250px',
                        maxWidth: 'none',
                        //   backgroundColor: "rgb(0 0 0 / 0.1)",
                    }
                }}
            >
                <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
                    Select Date to add Record
                </DialogTitle>
                <IconButton
                    aria-label="close"
                    onClick={handleAddNewDateClose}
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
                    <Typography gutterBottom>
                        <div className="container-fluid">
                            <Row>
                                <Col className="mb-3" xs={12} sm={12} md={12} lg={12}>
                                    <LocalizationProvider dateAdapter={AdapterDayjs}>
                                        <DatePicker
                                            label="Select Date"
                                            value={selecteddate}
                                            onChange={(newValue) => { setSelectedDate(newValue); setCloseTime(newValue) }}
                                            minDate={minDate}
                                            maxDate={maxDate}
                                            shouldDisableDate={shouldDisableDate}
                                            format="DD/MM/YY"
                                            slotProps={{
                                                textField: {
                                                    fullWidth: true,
                                                    size: 'medium',
                                                    variant: 'outlined',
                                                    InputProps: {
                                                        style: {
                                                            fontSize: selecteddate ? '1.2rem' : '1rem',
                                                        },
                                                    },
                                                },
                                            }}

                                        />
                                    </LocalizationProvider>
                                </Col>
                                <Col className='d-flex justify-content-center'>
                                    <Button variant='contained' onClick={() => handleSelectedDate()}>
                                        Select Date
                                    </Button>
                                </Col>
                            </Row>
                        </div>
                    </Typography>
                </DialogContent>
            </BootstrapDialog>

            {/* new record select date warning */}
            <Snackbar
                open={addnewrecwarning}
                autoHideDuration={1500}
                onClose={() => { setAddNewRecWarning(false) }}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert
                    severity="warning"
                    sx={{ width: '100%' }}
                >
                    Please Select date to continue.
                </Alert>
            </Snackbar>
        </>
    )
}

export default Modal