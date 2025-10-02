import React, { useState } from 'react'
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Col, ListGroup, Row } from 'react-bootstrap';
import CloseIcon from '@mui/icons-material/Close';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Button, TextField, Typography, Dialog, DialogTitle, DialogContent, DialogActions, IconButton, Alert, Snackbar } from '@mui/material';
import { styled } from '@mui/material/styles';
import CheckIcon from '@mui/icons-material/Check';
import { useAppContext } from './context/context';



const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1),
  },
}));




function LeftMenu() {

  const [expanded, setExpanded] = React.useState(false);

  const { year, setYear, month, setMonth } = useAppContext();

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "Augest",
    "Septmber",
    "October",
    "November",
    "December",
  ];

  const [yeardetails, setYearDetails] = useState([
    { year: "2023" },
    { year: "2024" },
    { year: "2025" }
  ]);


  const data = [
    {
      day: "01/01/2024",
      month: "January",
      year: "2024",
      Description: "This Descripiton for 01/01/2024"
    },
    {
      day: "02/01/2024",
      month: "January",
      year: "2024",
      Description: "This Descripiton for 02/01/2024"
    },
    {
      day: "01/02/2024",
      month: "February",
      year: "2024",
      Description: "This Descripiton for 01/02/2024"
    },
    {
      day: "01/01/2025",
      month: "January",
      year: "2025",
      Description: "This Descripiton for 01/01/2025"
    },
    {
      day: "01/01/2026",
      month: "January",
      year: "2026",
      Description: "This Descripiton for 01/01/2026"
    },
    {
      day: "05/01/2026",
      month: "January",
      year: "2026",
      Description: "This Descripiton for 01/01/2026"
    },
  ]


  const handleChange = (panel) => (event, isExpanded) => {
    if (!isExpanded) {
      setYear(null);
      setMonth(null);
    }
    setExpanded(isExpanded ? panel : false);

  };

  const handleData = (month, year) => {
    // debugger    
    setYear(year);
    setMonth(month);

    // let getFilteredData = data.filter((item) => month === item.month && year === item.year);

    // console.log(getFilteredData)

  }

  // Add Year
  const [isaddyear, setIsAddYear] = useState(false);
  const [selectedyear, setSelectedYear] = useState(null);
  const [showsuccessalert, setShowSuccessAlert] = useState(false)
  const [showwarningalert, setShowWarningAlert] = useState(false)

  const addyear = () => {
    console.log(selectedyear.format('YYYY'))

    let syear = selectedyear.format('YYYY');

    if (!selectedyear) return;

    let year = yeardetails.find((item) => item.year == syear);

    if (year === undefined) {
      // setYearDetails([...yeardetails, { year:syear }]);
      const updatedYearDetails = [...yeardetails, { year: syear }];
      updatedYearDetails.sort((a, b) => a.year - b.year);
      setYearDetails(updatedYearDetails);

      setShowSuccessAlert(true)
      setIsAddYear(false)
    } else {
      setShowWarningAlert(true)
    }

  }

  const handleClose = () => {
    setIsAddYear(false)
  }

  const isSelected = (m, y) => {
    return month === m && y === year
  };

  return (
    <>
      {/* <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
      Here is a gentle confirmation that your action was successful.
    </Alert> */}
      <div style={{ width: "22%", height: "100%", backgroundColor: "#f0f0f0" }}>
        <div style={{ width: "100%" }}>
          <div className="d-flex justify-content-between w-100 p-1 align-items-center fw-bold">
            <div>
              <p style={{ color: 'rgba(0, 0, 0, 0.6)', margin: 0 }} className='px-3'>
                Add Year
              </p>
            </div>
            <Button variant="outlined" style={{ height: 40, color: 'rgba(0, 0, 0, 0.6)', fontSize: 28, border: "none" }} color='inherit'
              onClick={() => setIsAddYear(true)}
            >
              +
            </Button>
          </div>
        </div>
        {
          yeardetails.map((Year) =>
            <Accordion expanded={expanded === Year.year} onChange={handleChange(Year.year)} style={{ backgroundColor: "#f0f0f0" }}>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls="panel1bh-content"
                id="panel1bh-header"
              >
                <Typography component="span" sx={{ color: 'text.secondary' }}>
                  {Year.year}
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <ListGroup defaultActiveKey="#link1" style={{ width: "100%" }}>

                  {
                    months.map((Month) =>
                      <ListGroup.Item action onClick={() => { handleData(Month, Year.year) }}
                        variant='secondary'
                        active={isSelected(Month, Year.year)}
                        style={{
                          backgroundColor: isSelected(Month, Year.year) ? '#c4c8cb' : '',
                          border:"none",
                          color: isSelected(Month, Year.year) ? '#000' : ''
                        }}
                        >
                        {Month}
                      </ListGroup.Item>
                    )
                  }

                </ListGroup>
              </AccordionDetails>
            </Accordion>
          )
        }

      </div>
      <BootstrapDialog
        // onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={isaddyear}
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
          Add Year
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
          <Typography gutterBottom>
            <div className="container-fluid">
              <Row>
                <Col className="mb-3" xs={12} sm={12} md={12} lg={12}>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DatePicker
                      label="Selct Year"
                      format="YYYY"
                      views={['year']}
                      value={selectedyear}
                      onChange={(value) => setSelectedYear(value)}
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
                <Col className='d-flex justify-content-center'>
                  <Button variant='contained' onClick={() => addyear()}>
                    Add Year
                  </Button>
                </Col>
              </Row>
            </div>
          </Typography>
        </DialogContent>
      </BootstrapDialog>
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
          Please verify if the year {selectedyear ? selectedyear.format('YYYY') : ''} is already listed in your menu.
        </Alert>
      </Snackbar>

      <Snackbar
        open={showsuccessalert}
        autoHideDuration={1500}
        onClose={() => { setShowSuccessAlert(false); setSelectedYear(null) }}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity="success"
          sx={{ width: '100%' }}
        >
          The year {selectedyear ? selectedyear.format('YYYY') : ''} has been successfully added to your menu.
        </Alert>
      </Snackbar>
    </>
  )
}

export default LeftMenu;