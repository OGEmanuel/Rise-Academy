import InputField from "@/components/text-input";
import { revalidateLogic, useForm } from "@tanstack/react-form";
import { useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { z } from "zod";

const formSchema = z.object({
  fullName: z.string().min(2, {
    error: "Enter your full name here",
  }),
  email: z.email("Invalid email"),
  objective: z.string().min(10, {
    error: "Objective should be at least 10 characters long",
  }),
});

export default function HomeScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [objective, setObjective] = useState("");
  const [viewObjective, setViewObjective] = useState(false);

  const form = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      objective: "",
    },
    validationLogic: revalidateLogic(),
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value }) => {
      form.reset();
      setFullName(value.fullName);
      setEmail(value.email);
      setObjective(value.objective);
      setViewObjective(true);
    },
  });

  const handleClear = () => {
    setFullName("");
    setEmail("");
    setObjective("");
    setViewObjective(false);
  };

  return (
    <>
      <View className="flex-1 p-6 gap-8">
        <View className="gap-6">
          <form.Field name="fullName">
            {(field) => (
              <InputField
                label="Full name"
                field={field}
                autoCapitalize={"words"}
              />
            )}
          </form.Field>
          <form.Field name="email">
            {(field) => (
              <InputField
                field={field}
                label="Email"
                keyboardType="email-address"
                inputMode="email"
                autoCapitalize={"none"}
                textContentType="emailAddress"
              />
            )}
          </form.Field>
          <form.Field name="objective">
            {(field) => (
              <InputField
                field={field}
                numberOfLines={6}
                multiline
                label="Objective"
                className="h-40"
                textAlignVertical="top"
              />
            )}
          </form.Field>
        </View>
        <Pressable
          onPress={form.handleSubmit}
          className="bg-blue-600 py-4 rounded-lg active:opacity-75"
        >
          <Text className="text-center text-white text-xl font-semibold">
            Submit
          </Text>
        </Pressable>
      </View>
      <Modal
        visible={viewObjective}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={handleClear}
      >
        <View className="p-6 flex-1 gap-8">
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
    </>
  );
}
