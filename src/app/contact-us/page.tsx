import { Email, FmdGoodOutlined, Phone } from "@mui/icons-material";
import { Card, Typography } from "@mui/material";

export default function ContactUs() {
  return (
    <div className="lg:mx-45 xl:mx-58 text-[#2C2C6D] mt-4 font-lato flex flex-col mx-4">
      <h1 className="text-2xl lg:text-4xl font-bold  font-montserrat ">
        CONTACT US
      </h1>
      <p className="text-md lg:text-xl font-montserrat font-semibold mb-2">
        Get in touch with any enquiries, we’d love to hear from you.
      </p>
      <div className="md:w-80">
        <Card className="flex p-4 font-lato mb-4">
          <FmdGoodOutlined fontSize="large" />
          <div className="flex flex-col ml-2">
            <Typography
              className="font-bold font-lato "
              sx={{ color: "#2C2C6D", fontWeight: "700" }}
            >
              ADDRESS
            </Typography>
            <p>249 Kensington Street, Bradford, BD8 9LN</p>
          </div>
        </Card>
        <Card className="flex p-4 font-lato mb-4">
          <Phone fontSize="large" />
          <div className="flex flex-col ml-2">
            <Typography
              className="font-bold font-lato "
              sx={{ color: "#2C2C6D", fontWeight: "700" }}
            >
              PHONE
            </Typography>
            <p>01274780452</p>
          </div>
        </Card>
        <Card className="flex p-4 font-lato mb-4">
          <Email fontSize="large" />
          <div className="flex flex-col ml-2">
            <Typography
              className="font-bold font-lato "
              sx={{ color: "#2C2C6D", fontWeight: "700" }}
            >
              EMAIL
            </Typography>
            <p>info@almustafacentre.org.uk</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
