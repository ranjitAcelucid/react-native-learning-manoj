import {Client,Avatars,Account,Databases} from 'react-native-appwrite';

export const client=new Client()
    .setProject('6883378b000e07842807')
    //.setPlatform('com.reactnative.firstapp')
    .setEndpoint('https://nyc.cloud.appwrite.io/v1')

export const account=new Account(client)
export const avatars=new Avatars(client)
export const databases=new Databases(client)