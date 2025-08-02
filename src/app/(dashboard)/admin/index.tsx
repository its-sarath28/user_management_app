import { CaretRightIcon } from "phosphor-react-native";
import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
  View,
} from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

import CustomText from "@/components/CustomText";
import Header from "@/components/Header";
import IPAndCountry from "@/components/IPAndCountry";
import ScreenWrapper from "@/components/ScreenWrapper";
import UserCard from "@/components/UserCard";

import { getAllUsers } from "@/service/auth.service";

import { colors, radius, spacingX } from "@/constant/theme";
import { User } from "@/types";

const AdminDashboard = () => {
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [page, setPage] = useState<number>(1);
  const [hasMore, setHasMore] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [hasFetched, setHasFetched] = useState<boolean>(false);
  const PAGE_SIZE: number = 10;

  const getUsers = async (nextPage: number = 1) => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    setHasFetched(true);

    const users = await getAllUsers(true, nextPage, PAGE_SIZE);

    if (users.length < PAGE_SIZE) {
      setHasMore(false);
    }

    setAllUsers((prev) => [...prev, ...users]);
    setPage(nextPage);
    setIsLoading(false);
  };

  return (
    <ScreenWrapper>
      <Header />

      <IPAndCountry />

      {allUsers.length === 0 && (
        <TouchableOpacity
          onPress={() => getUsers(1)}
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
        ListEmptyComponent={() => {
          if (!hasFetched) return null;
          return (
            <View
              style={{ alignItems: "center", marginTop: verticalScale(30) }}
            >
              <CustomText size={12}>
                {isLoading ? "Loading..." : "No users found."}
              </CustomText>
            </View>
          );
        }}
        ListFooterComponent={() =>
          isLoading && hasFetched ? (
            <View
              style={{
                alignItems: "center",
                paddingVertical: verticalScale(10),
              }}
            >
              <ActivityIndicator
                size={"small"}
                color={colors.light.NEUTRAL900}
              />
            </View>
          ) : null
        }
        onEndReachedThreshold={0.5}
        onEndReached={() => {
          if (hasFetched && allUsers.length > 0) {
            getUsers(page + 1);
          }
        }}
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
