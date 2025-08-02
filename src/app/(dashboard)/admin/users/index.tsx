import { format } from "date-fns";
import { router } from "expo-router";
import { CaretLeftIcon } from "phosphor-react-native";
import React, { useEffect, useState } from "react";
import { FlatList, Pressable, View } from "react-native";
import { scale, verticalScale } from "react-native-size-matters";

import CustomText from "@/components/CustomText";
import ScreenWrapper from "@/components/ScreenWrapper";

import { getAllUsers } from "@/service/auth.service";

import { colors, radius, spacingY } from "@/constant/theme";
import { User } from "@/types";

const UserList = () => {
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    setIsLoading(true);
    const users = await getAllUsers(true);
    setIsLoading(false);

    setAllUsers(users);
  };

  const UserCard = ({ item }: { item: User }) => (
    <View
      style={{
        borderWidth: 1,
        borderColor: colors.light.NEUTRAL400,
        paddingHorizontal: scale(10),
        paddingVertical: verticalScale(10),
        borderRadius: radius._6,
        gap: spacingY._20,
      }}
    >
      <View style={{ gap: spacingY._3 }}>
        <CustomText fontWeight={700} color={colors.light.NEUTRAL500}>
          Full name
        </CustomText>
        <CustomText size={14}>{item.fullName}</CustomText>
      </View>

      <View style={{ gap: spacingY._3 }}>
        <CustomText fontWeight={700} color={colors.light.NEUTRAL500}>
          Username
        </CustomText>
        <CustomText size={14}>{item.username}</CustomText>
      </View>

      <View style={{ gap: spacingY._3 }}>
        <CustomText fontWeight={700} color={colors.light.NEUTRAL500}>
          Registered On
        </CustomText>
        <CustomText size={14}>{format(item.registeredOn, "PPpp")}</CustomText>
      </View>
    </View>
  );

  return (
    <ScreenWrapper>
      <View
        style={{
          marginTop: verticalScale(20),
          marginBottom: verticalScale(10),
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: scale(20),
        }}
      >
        <Pressable
          onPress={() => router.back()}
          style={{
            paddingHorizontal: scale(10),
            paddingVertical: verticalScale(10),
            borderRadius: radius._10,
            backgroundColor: colors.light.NEUTRAL200,
          }}
        >
          <CaretLeftIcon size={verticalScale(15)} weight="bold" />
        </Pressable>

        <CustomText
          size={12}
          fontWeight={800}
          style={{ textAlign: "center", flex: 1 }}
        >
          Users
        </CustomText>

        <View
          style={{
            width: scale(40),
          }}
        />
      </View>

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
      />
    </ScreenWrapper>
  );
};

export default UserList;
