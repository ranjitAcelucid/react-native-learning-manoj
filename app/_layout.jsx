import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'
import { colors } from '../constants/colors'
import { StatusBar } from 'expo-status-bar'
import { UserProvider } from '../contexts/UserContext'
import { BooksProvider } from '../contexts/BooksContext'

const RootLayout = () => {
    const colorScheme=useColorScheme()
    const theme = colors[colorScheme]?? colors.light

  return (
    <UserProvider>
      <BooksProvider>
    <StatusBar value="auto"></StatusBar>
    <Stack screenOptions={{
        headerStyle:{backgroundColor:theme.navBackground},
        headerTintColor:theme.title
    }}>
      
        <Stack.Screen name="index" options={{title:"Home",headerTitleAlign:"center"}}/>
        <Stack.Screen name="(auth)" options={{headerShown:false}}></Stack.Screen>
        <Stack.Screen name="(dashboard)" options={{headerShown:false}}></Stack.Screen>
    </Stack>
    </BooksProvider>
    </UserProvider>
  )
}

export default RootLayout

const styles = StyleSheet.create({})