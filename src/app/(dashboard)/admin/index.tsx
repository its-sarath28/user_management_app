import { CaretRightIcon } from "phosphor-react-native";
import React, { useState } from "react";
import { FlatList, TouchableOpacity, View } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

import CustomText from "@/components/CustomText";
import Header from "@/components/Header";
import IPAndCountry from "@/components/IPAndCountry";
import ScreenWrapper from "@/components/ScreenWrapper";

import UserCard from "@/components/UserCard";
import { colors, radius, spacingX } from "@/constant/theme";
import { getAllUsers } from "@/service/auth.service";
import { User } from "@/types";

const AdminDashboard = () => {
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const getUsers = async () => {
    setIsLoading(true);
    const users = await getAllUsers(true);
    setIsLoading(false);

    setAllUsers(users);
  };

  return (
    <ScreenWrapper>
      <Header />

      <IPAndCountry />

      {allUsers.length === 0 && (
        <TouchableOpacity
          onPress={getUsers}
          style={{
            flexDirection: "row",
            alignItems: "center",
            alignSelf: "center",
            marginTop: verticalScale(30),
            marginBottom: verticalScale(15),
            backgroundColor: colors.light.NEUTRAL900,
            paddingHorizontal: scale(15),
            paddingVertical: verticalScale(8),
            borderRadius: radius._6,
            gap: spacingX._10,
          }}
        >
          <CustomText size={12} color={colors.light.NEUTRAL100}>
            View all users
          </CustomText>
          <CaretRightIcon
            size={verticalScale(12)}
            color={colors.light.NEUTRAL100}
          />
        </TouchableOpacity>
      )}

      <FlatList
        data={allUsers}
        renderItem={({ item }) => <UserCard item={item} />}
        keyExtractor={(item) => item.username}
        ItemSeparatorComponent={() => (
          <View style={{ marginVertical: verticalScale(10) }} />
        )}
        ListEmptyComponent={() => (
          <View
            style={{
              alignItems: "center",
              justifyContent: "center",
              marginTop: verticalScale(30),
            }}
          >
            <CustomText size={12}>
              {isLoading ? "Loading..." : "No users found."}
            </CustomText>
          </View>
        )}
        contentContainerStyle={{
          marginHorizontal: scale(20),
          marginTop: verticalScale(20),
          paddingBottom: verticalScale(40),
        }}
        maxToRenderPerBatch={6}
        showsVerticalScrollIndicator={false}
      />
    </ScreenWrapper>
  );
};

export default AdminDashboard;
