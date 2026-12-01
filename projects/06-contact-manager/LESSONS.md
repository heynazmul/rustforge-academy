## 1. Data shape
Contact-কে (id, name) pair হিসেবে শুরু করো। বড় app-এ HashMap<u32,String> ব্যবহার করা যায়; duplicate insert policy আগে নির্ধারণ করো।

Start with ID/name pairs; evolve to HashMap with explicit duplicate policy.

## 2. Lookup
iter().find দিয়ে ID match করো। map দিয়ে borrowed name থেকে owned String ফেরত দাও।

Use iter().find and map to return an owned name.

## 3. Missing record
ID না থাকলে None, খালি string নয়। একই ID একাধিক থাকলে data invariant ভাঙে; insert-এর সময় reject করো।

Return None for absence; enforce unique IDs at insertion.

## 4. Test
Known, unknown, empty collection পরীক্ষা করো। পরে Entry API দিয়ে add/remove implement করো।

Test present, absent and empty cases; extend using HashMap Entry.