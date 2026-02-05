import { StyleSheet } from 'react-native'
import React from 'react'
import { LogBox } from 'react-native'
import store from './redux/store'
import { Provider } from 'react-redux'
import StackNavigator from './src/Navigation/StackNavigator'

LogBox.ignoreAllLogs();

const App = () => {
  return (
    <Provider store={store}>
      
      <StackNavigator />
    </Provider>
  )
}

export default App

const styles = StyleSheet.create({})