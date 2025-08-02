import React from "react";

import CurrentUserBox from "@/components/CurrentUserBox";
import Header from "@/components/Header";
import IPAndCountry from "@/components/IPAndCountry";
import ScreenWrapper from "@/components/ScreenWrapper";

const Dashboard = () => {
  return (
    <ScreenWrapper>
      <Header />

      <IPAndCountry />

      <CurrentUserBox />
    </ScreenWrapper>
  );
};

export default Dashboard;
