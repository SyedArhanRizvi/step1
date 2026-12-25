import React from 'react'
import S1 from './sections/S1'
import S2 from './sections/S2'
import S3 from './sections/S3'
import S4 from './sections/S4'
import S5 from './sections/S5'
import S6 from '../services/website-development/sections/S6'
import { GENERAL_SERVICES } from "@/lib/enquiry-services";
import S7 from './sections/S7'
import S8 from './sections/S8'
import S9 from './sections/S9'

function AboutUsPage() {
  return (
    <>
    <S1></S1>
    <S2></S2>
    <S3></S3>
    <S4></S4>
    <S5></S5>
    <S9></S9>
    <S6 servicesOptions={GENERAL_SERVICES} source="general-enquiry" selectPlaceholder="Select a service"></S6>
    <S7></S7>
    {/* <S8></S8>  */}
    </>
  )
}

export default AboutUsPage