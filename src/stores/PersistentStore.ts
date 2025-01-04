import { MMKV } from "react-native-mmkv";

export enum StorageKeys {
     recents = 'recents',
     suggestions = 'suggestions',
     profile = 'profile'
}
export class PersistentStore {
     appData = new MMKV({id: "appData"})
     
      static shared = new PersistentStore()
      
}

let appDataStorage = PersistentStore.shared.appData
 
export default appDataStorage