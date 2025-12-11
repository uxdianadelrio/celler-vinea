import React from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
} from "@mui/material";

import PageTitle from "../../components/shared/PageTitle";

export default function ContactPage() {
  return (
    <Box sx={{ bgcolor: "background.default", pb: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        <PageTitle
          title="Contact Us"
          subtitle="We'd love to hear from you. Whether you have questions about our wines, want to schedule a tasting, or just want to say hello."
        />

        <Paper
          elevation={1}
          sx={{
            borderRadius: 3,
            p: { xs: 3, md: 5 },
          }}
        >
          {/* LAYOUT PRINCIPAL: FORM + MAPA */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" }, // columna en móvil, fila en desktop
              gap: 4,
            }}
          >
            {/* COLUMNA IZQUIERDA: FORMULARIO */}
            <Box sx={{ flex: 1 }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: '"Playfair Display", serif',
                  fontWeight: 500,
                  mb: 3,
                }}
              >
                Send us a Message
              </Typography>

              <Box component="form" noValidate autoComplete="off">
                <TextField
                  fullWidth
                  label="Name *"
                  variant="outlined"
                  margin="normal"
                />
                <TextField
                  fullWidth
                  label="Email *"
                  type="email"
                  variant="outlined"
                  margin="normal"
                />
                <TextField
                  fullWidth
                  label="Subject *"
                  variant="outlined"
                  margin="normal"
                />
                <TextField
                  fullWidth
                  label="Message *"
                  variant="outlined"
                  margin="normal"
                  multiline
                  rows={5}
                />

                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    mt: 3,
                    py: 1.2,
                    bgcolor: "#5A122A",
                    "&:hover": { bgcolor: "#470d21" },
                    textTransform: "none",
                    fontWeight: 500,
                  }}
                >
                  Send Message
                </Button>
              </Box>
            </Box>

            {/* COLUMNA DERECHA: MAPA + INFO */}
            <Box sx={{ flex: 1 }}>
              {/* MAPA */}
              <Box
                sx={{
                  borderRadius: 2,
                  overflow: "hidden",
                  mb: 3,
                  height: { xs: 260, md: 360 },
                }}
              >
                <iframe
                  title="Winery Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2993.524485670929!2d2.1734!3d41.3851!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a4a2f3d3c7b1a5%3A0x3a4d9b432a2f3b!2sBarcelona!5e0!3m2!1sen!2es!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: "block" }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </Box>

              {/* INFO DE CONTACTO */}
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: '"Playfair Display", serif',
                    fontWeight: 500,
                    mb: 2,
                  }}
                >
                  Visit Us
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: "text.secondary", mb: 2 }}
                >
                  Carrer de la Vinya 12
                  <br />
                  08000 Barcelona, Spain
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: "text.secondary", mb: 1 }}
                >
                  Phone: +34 555 123 456
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "text.secondary", mb: 3 }}
                >
                  Email: hello@signaturewines.com
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: "text.secondary", lineHeight: 1.8 }}
                >
                  Monday – Friday: 10am – 6pm
                  <br />
                  Saturday: 11am – 5pm
                  <br />
                  Sunday: Closed
                </Typography>
              </Box>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
