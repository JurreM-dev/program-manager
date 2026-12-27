HAI 1.4
   BTW getting the stdlib
    CAN HAS STDLIB? 

   BTW seed
    I IZ STDLIB'Z MIX YR 45678 MKAY

   VISIBLE "========= Dog generator ========="

   BTW making the array of names
    I HAS A NAMELIST ITZ A BUKKIT
    NAMELIST HAS A SRS 0 ITZ "Luna"
    NAMELIST HAS A SRS 1 ITZ "Bell"
    NAMELIST HAS A SRS 2 ITZ "Max"
    NAMELIST HAS A SRS 3 ITZ "Daisy"
    NAMELIST HAS A SRS 4 ITZ "Nova"
    NAMELIST HAS A SRS 5 ITZ "Oliver"
    NAMELIST HAS A SRS 6 ITZ "Coco"
    NAMELIST HAS A SRS 7 ITZ "Lola"
    NAMELIST HAS A SRS 8 ITZ "Teddy"
    NAMELIST HAS A SRS 9 ITZ "Cooper"
    NAMELIST HAS A SRS 10 ITZ "Jack"
    NAMELIST HAS A SRS 11 ITZ "Goose"
    NAMELIST HAS A SRS 12 ITZ "Bruno"
    NAMELIST HAS A SRS 13 ITZ "Loki"
    NAMELIST HAS A SRS 14 ITZ "The bringer of all destruction and despair"

   BTW generating a random number
    I HAS A NAME_IDX ITZ I IZ STDLIB'Z BLOW YR 15 MKAY

    VISIBLE "Name: " NAMELIST'Z SRS NAME_IDX

   BTW an array of breeds
    I HAS A BREEDSLIST ITZ A BUKKIT
    BREEDSLIST HAS A SRS 0 ITZ "Golden retriever"
    BREEDSLIST HAS A SRS 1 ITZ "Labrador retriever"
    BREEDSLIST HAS A SRS 2 ITZ "Frech bulldog"
    BREEDSLIST HAS A SRS 3 ITZ "German Shepherd"
    BREEDSLIST HAS A SRS 4 ITZ "Poodle"
    BREEDSLIST HAS A SRS 5 ITZ "Beagle"
    BREEDSLIST HAS A SRS 6 ITZ "Terrier"
    BREEDSLIST HAS A SRS 7 ITZ "Doberman"
    BREEDSLIST HAS A SRS 8 ITZ "Boxer"
    BREEDSLIST HAS A SRS 9 ITZ "Dalmatien"

   BTW generating a random number
    I HAS A BREED_IDX ITZ I IZ STDLIB'Z BLOW YR 10 MKAY

    VISIBLE "Breed: " BREEDSLIST'Z SRS BREED_IDX

   BTW age
    I HAS A AGE ITZ I IZ STDLIB'Z BLOW YR 21 MKAY

    VISIBLE "Age: " AGE

   BTW generating hobbies
    I HAS A PREHOBBYS ITZ A BUKKIT
    PREHOBBYS HAS A SRS 0 ITZ "chewing on "
    PREHOBBYS HAS A SRS 1 ITZ "playing with "
    PREHOBBYS HAS A SRS 2 ITZ "hunting "
    PREHOBBYS HAS A SRS 3 ITZ "getting ragebaited by "
    PREHOBBYS HAS A SRS 4 ITZ "fighting with "

    I HAS A SECHOBBYS ITZ A BUKKIT
    SECHOBBYS HAS A SRS 0 ITZ "rocks"
    SECHOBBYS HAS A SRS 1 ITZ "birds"
    SECHOBBYS HAS A SRS 2 ITZ "leaves"
    SECHOBBYS HAS A SRS 3 ITZ "cats"
    SECHOBBYS HAS A SRS 4 ITZ "a tennis ball"

    I HAS A PRE_IDX ITZ I IZ STDLIB'Z BLOW YR 5 MKAY
    I HAS A SEC_IDX ITZ I IZ STDLIB'Z BLOW YR 5 MKAY

    VISIBLE "Hobby: " PREHOBBYS'Z SRS PRE_IDX SECHOBBYS'Z SRS SEC_IDX

  BTW closing the block
   VISIBLE "============================="
KTHXBYE