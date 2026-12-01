## 1. File format
প্রতিটি row status|title; open বা done status valid। PHP explode-এর পরিবর্তে split_once delimiter না থাকলে None দেয়।

Define a line format; split_once explicitly handles missing delimiters.

## 2. Error type
Result<bool,&'static str> দিয়ে completed status অথবা error ফেরত দাও। ? দিয়ে missing separator propagate করো।

Return Result with a simple static error; propagate missing delimiters.

## 3. Persistence boundary
খালি title ও unknown status reject করো। File I/O-তে NotFound আলাদাভাবে handle করো; writes atomic replacement দিয়ে উন্নত করো।

Reject malformed data and handle file I/O separately; consider atomic replacement.

## 4. Test
done, open ও invalid row assert করো। এরপর read_to_string ও write দিয়ে restart persistence পরীক্ষা করো।

Test valid and invalid rows; add file persistence and restart tests.