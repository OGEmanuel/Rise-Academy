import InputField from "@/components/text-input";
import { useState } from "react";
import { Alert, Modal, Pressable, Text, View } from "react-native";

export default function HomeScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [objective, setObjective] = useState("");
  const [viewObjective, setViewObjective] = useState(false);

  const handleSubmit = () => {
    if (fullName === "" || !email.includes("@") || objective === "") {
      Alert.alert(
        "Form incomplete",
        "Kindly Fill in every input field to proceed!",
      );
      return;
    }
    setViewObjective(true);
  };

  const handleClear = () => {
    setFullName("");
    setEmail("");
    setObjective("");
    setViewObjective(false);
  };
  return (
    <View className="flex-1 p-6 gap-8">
      <View className="gap-6">
        <InputField
          label="Full name"
          onSetValue={setFullName}
          value={fullName}
          autoCapitalize={"words"}
        />
        <InputField
          onSetValue={setEmail}
          value={email}
          label="Email"
          keyboardType="email-address"
          inputMode="email"
          autoCapitalize={"none"}
          textContentType="emailAddress"
        />
        <InputField
          onSetValue={setObjective}
          value={objective}
          numberOfLines={6}
          multiline
          label="Objective"
          className="h-40"
          textAlignVertical="top"
        />
      </View>
      <View className="gap-6">
        <Pressable
          onPress={handleSubmit}
          className="bg-blue-600 py-4 rounded-lg active:opacity-75"
        >
          <Text className="text-center text-white text-xl font-semibold">
            Submit
          </Text>
        </Pressable>
        <Modal
          visible={viewObjective}
          animationType="slide"
          presentationStyle="pageSheet"
          onRequestClose={handleClear}
        >
          <View className="p-6 flex-1 gap-8 justify-center">
            <View>
              <Text className="text-2xl font-bold">Full Name:</Text>
              <Text className="text-2xl">{fullName}</Text>
            </View>
            <View>
              <Text className="text-2xl font-bold">Email Address:</Text>
              <Text className="text-2xl">{email}</Text>
            </View>
            <View>
              <Text className="text-2xl font-bold">Objective:</Text>
              <Text className="text-2xl">{objective}</Text>
            </View>
            <Pressable
              onPress={handleClear}
              className="bg-blue-600 w-full py-4 rounded-lg active:opacity-75"
            >
              <Text className="text-center text-white text-xl font-semibold">
                Close
              </Text>
            </Pressable>
          </View>
        </Modal>
      </View>
    </View>
  );
}
