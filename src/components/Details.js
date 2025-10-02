import React, { useEffect, useState } from 'react'
import SearchIcon from '@mui/icons-material/Search';
import { Box, Button, Card, CardActionArea, CardContent, TextField, Typography, Dialog, Snackbar, Alert, DialogTitle, DialogContent, DialogContentText, DialogActions, Slide, } from '@mui/material';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import { styled } from '@mui/material/styles';
import Modal from '../common-components/Modal';
import ViewModal from '../common-components/ViewModal';
import { useAppContext } from './context/context';
import dayjs from 'dayjs';

// Dialog
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
        padding: theme.spacing(2),
    },
    '& .MuiDialogActions-root': {
        padding: theme.spacing(1),
    },
}));

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

function Details() {

    const { month, year, cards, setCards } = useAppContext();

    useEffect(() => {
        // if(month){
        // console.log(`Detail month : ${month} , year : ${year}`);
        // }
    }, [month, year])


    // const cards = [
    //     {
    //         id: 1,
    //         date: '01/01/2025',
    //         description: 'Plants are essential for all life.',
    //     },
    //     {
    //         id: 2,
    //         date: '17/02/2025',
    //         description: 'Animals are a part of nature.',
    //     },
    //     {
    //         id: 3,
    //         date: '20/03/2025',
    //         description: 'Humans depend on plants and animals for survival. ',
    //     },
    //     {
    //         id: 4,
    //         date: '28/03/2026',
    //         description: 'Humans depend on plants and animals for survival.',
    //     },
    //     {
    //         id: 5,
    //         date: '05/05/2024',
    //         description: 'Humans depend on plants and animals for survival.',
    //     },
    // ];


    // Available data (Card) Filter 
    const monthNameToNumber = {
        January: "01",
        February: "02",
        March: "03",
        April: "04",
        May: "05",
        June: "06",
        July: "07",
        August: "08",
        September: "09",
        October: "10",
        November: "11",
        December: "12"
    };


    const [availablecards, setAvailableCards] = useState([]);

    useEffect(() => {
        if (month && year) {

            let filtered = cards.filter((item) => {
                const [day, fmonth, fyear] = item.date.split("/");

                return (
                    fmonth == monthNameToNumber[month] &&
                    fyear == year
                )
            })
            setAvailableCards(filtered)
            // console.log("filtered ", filtered)
        } else {
            setAvailableCards([]);
        }
    }, [month, year, cards])


    const [selectedCard, setSelectedCard] = React.useState();

    // Dialog

    const [open, setOpen] = React.useState(false);
    const [viewopen, setViewOpen] = React.useState(false);
    const [isdeleterecord, setIsDeleteRecord] = React.useState(false);
    const [deleterecorddate, setDeletRecordDate] = useState("");


    const handleClickOpen = (date, type) => {
        if (type === "edit") {
            setSelectedCard(date);
            setOpen(true);
        } else if (type === "view") {
            setSelectedCard(date);
            setViewOpen(true)
        } else {
            setIsDeleteRecord(true)
            setDeletRecordDate(date);
        }
    };

    //delete card
    const confirmDelete = () => {
        let removeCard = cards.filter((item) => item.date !== deleterecorddate);
        setCards(removeCard);
        setDeletRecordDate("");
        setIsDeleteRecord(false)
    }

    const cancelDeleteCard = () => {
        setDeletRecordDate("");
        setIsDeleteRecord(false)
    }

    // close All
    const handleClose = () => {
        setOpen(false);
        setViewOpen(false);
        setIsTradeEntry(false);
        setSelectedCard();
    };

    // Add data table

    const [istradeentry, setIsTradeEntry] = useState(false);
    const [showwarningalert, setShowWarningAlert] = useState(false);

    const addTradeEntry = () => {
        if (month && year) {
            setIsTradeEntry(true);
            // setOpen(true);
        } else {
            setShowWarningAlert(true);
        }
    }

    const addTradeEntryToDetails = (newTrade) => {
        setTradeEntries(prevEntries => [...prevEntries, newTrade]);
    };

    // Check date exists 
    const disabledDates = availablecards.map((item) => item.date);
    // const disabledDates = cards.map((item) => dayjs(item.date, 'DD/MM/YYYY').date());

    // open modal

    let openEditModal = {
        open: open,
        handleClose: handleClose,
        selectedCard: selectedCard,
        addtradeentry: istradeentry,
        addTradeEntryToDetails,
        disabledDates: disabledDates
    }

    let openViewModal = {
        open: viewopen,
        handleClose: handleClose,
        selectedCard: selectedCard,
    }


    //2. 424 > 3576

    // 7:1 (17>L> 7208  (3>W> 10728   Totl = 3520
    // 5:1 (16>L> 6784 (4>W> 14304   Totl = 7520
    // 4:1 (15>L> 6360 (5>W> 17880   Totl = 11520
    // 3:1 (13>L> 5512 (7>W> 25032   Totl = 19520
    // 2:1 (10>L> 4240 (10>W> 35760   Totl = 31520



    // get Trade data from modal
    const [tradeEntries, setTradeEntries] = useState(cards);


    return (
        <>
            <div style={{ padding: 20, width: "100%", height: "100%", backgroundColor: "rgb(0 0 0 / 0.1)" }}>
                <div style={{ width: "100%", display: "flex", justifyContent: "space-evenly", }}>
                    <TextField id="outlined-basic" style={{ width: "70%" }} label={
                        <>
                            <div style={{ display: "flex", }}>
                                <SearchIcon />
                                <p style={{ marginLeft: 10 }}>Search</p>
                            </div>
                        </>
                    }
                        variant="outlined" size='small' className='mb-3'
                        sx={{
                            '& label.Mui-focused': {
                                color: '#021526', // custom color on focus
                            },
                            '& .MuiOutlinedInput-root': {
                                '& fieldset': {
                                    borderColor: '#ccc',
                                },
                                '&:hover fieldset': {
                                    borderColor: '#999',
                                },
                                '&.Mui-focused fieldset': {
                                    border: '2px solid rgb(165, 165, 163)',
                                },
                            },
                        }}
                    />
                    <div style={{ width: "10%" }}>
                        <Button variant="outlined" style={{ height: 40, color: 'rgba(0, 0, 0, 0.6)', fontSize: 28, }} color='inherit'
                            onClick={() => addTradeEntry()}
                        >
                            +
                        </Button>
                    </div>

                    <div style={{ width: "10%" }}>
                        <Button variant="outlined" style={{ height: 40, width: 40 }} color='inherit'>
                            <DarkModeOutlinedIcon />
                            {/* <LightModeOutlinedIcon/> */}
                        </Button>
                    </div>
                </div>

                <div style={{ width: "100%" }}>
                    <div className='p-3' style={{ width: "100%", }}>
                        <Box
                            sx={{
                                width: '100%',
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, 260px)',
                                // justifyContent: 'center',
                                gap: 2,
                                padding: 0,
                            }}
                        // style={{ justifyContent: "space-between", }}
                        >
                            {availablecards.length > 0 ?

                                availablecards.map((card, index) => (
                                    <Card style={{ padding: 0, }}>
                                        <CardActionArea
                                            data-active={selectedCard === index ? '' : undefined}
                                            sx={{
                                                height: '100%',
                                                padding: 0,
                                                border: "1px solid rgb(230, 230, 229)",
                                                '&[data-active]': {
                                                    backgroundColor: 'action.selected',
                                                    '&:hover': {
                                                        backgroundColor: 'action.selectedHover',
                                                    },
                                                },
                                            }}
                                        >
                                            <CardContent sx={{ height: '100%' }}>
                                                <div className='mb-3'>
                                                    <Typography component="div" color='textSecondary' variant="h6" className='mb-2' style={{ fontSize: 18 }}>
                                                        {card.date}
                                                    </Typography>
                                                    <div style={{ display: "flex", marginBottom: 8, justifyContent: "space-between", alignItems: "center" }} className='px-1'>
                                                        <Typography variant="p" color='textSecondary' style={{ fontFamily: "inherit", fontSize: 16, }}>
                                                            Total Trade : 00
                                                        </Typography>
                                                        <Typography variant="p" color="textSecondary" style={{ fontFamily: "inherit", fontSize: 16, }}>
                                                            Pnl : 00
                                                        </Typography>
                                                    </div>
                                                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }} className='px-1'>
                                                        <Typography variant="p" color='textSecondary' style={{ fontFamily: "inherit", fontSize: 16, }}>
                                                            TP : 00
                                                        </Typography>
                                                        <Typography variant="p" color="textSecondary" style={{ fontFamily: "inherit", fontSize: 16, }}>
                                                            SL : 00
                                                        </Typography>
                                                        <Typography variant="p" color="textSecondary" style={{ fontFamily: "inherit", fontSize: 16, }}>
                                                            BE : 00
                                                        </Typography>
                                                    </div>
                                                    {/* <div style={{ display: "flex", marginBottom: 6, justifyContent:"space-between" }} className='px-1'>
                                                    <Typography variant="p" color='textSecondary' style={{ fontFamily: "inherit", fontSize: 16, }}>
                                                        Target : 00
                                                    </Typography>
                                                    <Typography variant="p" color="textSecondary" style={{ fontFamily: "inherit", fontSize: 16, }}>
                                                        Stop Loss : 00
                                                    </Typography>
                                                </div>
                                                <div style={{ display: "flex", marginBottom: 6, justifyContent:"space-between" }} className='px-1'>
                                                    <Typography variant="p" color="textSecondary" style={{ fontFamily: "inherit", fontSize: 16, }}>
                                                        Break Even : 00
                                                    </Typography>
                                                </div> */}
                                                    {/* <Typography variant="body2" color="text.secondary">
                                                    {card.description}
                                                </Typography> */}
                                                </div>

                                                <Button onClick={() => { handleClickOpen(card.date, 'view') }} color='info'>view</Button>
                                                <Button onClick={() => { handleClickOpen(card.date, 'edit') }} color='inherit'>edit</Button>
                                                <Button onClick={() => { handleClickOpen(card.date, 'delete') }} color='error'>delete</Button>
                                            </CardContent>
                                        </CardActionArea>
                                    </Card>
                                )) : ''
                            }
                        </Box>
                    </div>
                </div>
                <Snackbar
                    open={showwarningalert}
                    autoHideDuration={3000}
                    onClose={() => setShowWarningAlert(false)}
                    anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                >
                    <Alert
                        severity="warning"
                        sx={{ width: '100%' }}
                    >
                        Please Select Month and Year For Trade Entry .
                    </Alert>
                </Snackbar>

                <Modal data={openEditModal} />
                <ViewModal data={openViewModal} />
                {/* <h2 style={{ justifyContent: "center", alignItems: "center" }}>This Is Details Section </h2> */}
                {/* Delete Records */}
                <Dialog
                    open={isdeleterecord}
                    TransitionComponent={Transition}
                    keepMounted
                    onClose={handleClose}
                    aria-describedby="alert-dialog-slide-description"
                    maxWidth="xs"
                    fullWidth
                >
                    <DialogTitle>{"Are You sure want to delete Record ?"}</DialogTitle>
                    <DialogContent>
                        <DialogContentText id="alert-dialog-slide-description">
                            If you delete the data of {deleterecorddate}, you will not be able to see it again, and it cannot be recovered.
                        </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={cancelDeleteCard} color="primary" variant='outlined'>No</Button>
                        <Button onClick={confirmDelete} color="error" variant='outlined'>Yes</Button>
                    </DialogActions>
                </Dialog>
            </div>
        </>
    )
}
export default Details;