import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Homepage() {
  return (
    <View style={{
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    }}>
     <Text style={{ fontSize: 20, color: '#333' }}>Homepage</Text>
    </View>
  )
}

const styles = StyleSheet.create({})