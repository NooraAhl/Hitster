
const tracks = {
  // 1960-LUKU
  "001": "https://open.spotify.com/track/5Wrh3RUtj1UFo3tyq9UV93?si=7a8533bfcc2e4f15", // 1960 - Mauno Kuusisto - Kertokaa se hänelle
  "002": "https://open.spotify.com/track/1XunTmhOcj3xwh4b8P3isX?si=40cef5d2480941df", // 1960 - Elvis Presley - It's Now or Never
  "003": "https://open.spotify.com/track/6kdJ3zRWLtsS4ecVbliyoc?si=45d47350fa5940c7", // 1961 - Ben E. King - Stand by Me
  "004": "https://open.spotify.com/track/5VtaSzYEoPXJ28Qpt4ftXv?si=c1682032b2f845ac", // 1962 - Marion Rung - Tipi-tii
  "005": "https://open.spotify.com/track/6tdnDoWo1FXA687BBUZmVx?si=675aff4a7a144792", // 1962 - Little Eva - The Loco-Motion
  "006": "https://open.spotify.com/track/2bzpIAIZiFwfFLztNamc6X?si=b320333519c84d02", // 1963 - The Sounds - Emma
  "007": "https://open.spotify.com/track/4pbG9SUmWIvsROVLF0zF9s?si=7519b5bc8368430e", // 1963 - The Beatles - I Want to Hold Your Hand
  "008": "https://open.spotify.com/track/16u7VaQftmMu4ciA011z9X?si=3f27e12a47b8493e", // 1964 - Katri Helena - Puhelinlangat laulaa
  "009": "https://open.spotify.com/track/52HAHV1j93s5B8GoTNI7DJ?si=712c59bfb6c34647", // 1964 - Roy Orbison - Oh, Pretty Woman
  "010": "https://open.spotify.com/track/5LsGBUyedr5g5mGXgPNeW7?si=844d148c15ae447d", // 1965 - Danny - Vähän ennen kyyneleitä
  "011": "https://open.spotify.com/track/35thcN54eTXmPva6BF6WbM?si=4a20ac7f1ae3410f", // 1965 - The Rolling Stones - Satisfaction
  "012": "https://open.spotify.com/track/4E5rL7YL0hVUPqeMSpjEF2?si=2cb33e78e6e64fe2", // 1965 - The Beatles - Yesterday
  "013": "https://open.spotify.com/track/6xrXgC6AEPnJMXpMhSmCHn?si=cbc1b0c824f24be9", // 1966 - Kirka - Hetki lyö
  "014": "https://open.spotify.com/track/2PneNdtypG6XcgmWmGd9FI?si=8141f41250db4e4b", // 1966 - Nancy Sinatra - These Boots Are Made for Walkin'
  "015": "https://open.spotify.com/track/1ZEOIhSn6BKErV59bIgn76?si=24d03fbc3ae64355", // 1966 - The Mamas & The Papas - California Dreamin'
  "016": "https://open.spotify.com/track/7s25THrKz86DM225dOYwnr?si=2f3ae819fdb44bb2", // 1967 - Aretha Franklin - Respect
  "017": "https://open.spotify.com/track/0jvFkQfIcb7LgfvSGNiYVY?si=c83a2adeefc44b67", // 1967 - Martti Innanen - Elsa, kohtalon lapsi
  "018": "https://open.spotify.com/track/5uvosCdMlFdTXhoazkTI5R?si=5c2df2478ba64128", // 1967 - The Doors - Light My Fire
  "019": "https://open.spotify.com/track/1cP1twnQz9e6zPXyV4BQzP?si=d75bf81561be4c15", // 1968 - Tapani Kansa - Delilah
  "020": "https://open.spotify.com/track/1eT2CjXwFXNx6oY5ydvzKU?si=196bd96176284ab9", // 1968 - The Beatles - Hey Jude
  "021": "https://open.spotify.com/track/29U7stRjqHU6rMiS8BfaI9?si=e8b7efc60ef64092", // 1968 - Louis Armstrong - What a Wonderful World
  "022": "https://open.spotify.com/track/4kdNwCgcVrIVSnIpFdk5Se?si=ffa859d51ed24f69", // 1969 - Pasi Kaunisto - Koskaan et muuttua saa
  "023": "https://open.spotify.com/track/62AuGbAkt8Ox2IrFFb8GKV?si=6dc4210dcfe64dbc", // 1969 - Neil Diamond - Sweet Caroline
  "024": "https://open.spotify.com/track/6pxWv6GV35VGmcPf5dh6CH?si=c3b02bacb81048e4", // 1969 - Creedence Clearwater Revival - Proud Mary
  "025": "https://open.spotify.com/track/3iSws76HjaU7k49EqJVTfF?si=cb2bcac6953e4412", // 1969 - The Archies - Sugar, Sugar

  // 1970-LUKU
  "026": "https://open.spotify.com/track/6pPnxjqNAXQxS4AtwifTUz?si=14302b18953e40ea", // 1970 - Mari Laurila - Peppi Pitkätossu
  "027": "https://open.spotify.com/track/2uzlv8PjqsVvF1DhEahyhy?si=0ae5c4a6d39e4dbe", // 1970 - Mungo Jerry - In the Summertime
  "028": "https://open.spotify.com/track/3yOECX7ubmppSpCWpXrwJE?si=6ebba7d15a194c69", // 1970 - Katri Helena - Ei kauniimpaa
  "029": "https://open.spotify.com/track/38zsOOcu31XbbYj9BIPUF1?si=435099d7dfb8471f", // 1970 - Elton John - Your Song
  "030": "https://open.spotify.com/track/3SHstFFLQ9n45uUVtk8BKY?si=959dffc97a2d40b7", // 1971 - Fredi - Rakkaustarina
  "031": "https://open.spotify.com/track/7pKfPomDEeI4TPT6EOYjn9?si=16ae41c446914ce3", // 1971 - John Lennon - Imagine
  "032": "https://open.spotify.com/track/3Um9toULmYFGCpvaIPFw7l?si=b526350f9be245f0", // 1971 - Marvin Gaye - What's Going On
  "033": "https://open.spotify.com/track/7teMwabPGrZwzqCEfdxVYx?si=b399b5b3737c4a55", // 1972 - Juice Leskinen - Marilyn
  "034": "https://open.spotify.com/track/4N0TP4Rmj6QQezWV88ARNJ?si=2ede06765f3f4f33", // 1972 - Stevie Wonder - Superstition
  "035": "https://open.spotify.com/track/0pQskrTITgmCMyr85tb9qq?si=8e00eaeaf3ef4e8e", // 1972 - David Bowie - Starman
  "036": "https://open.spotify.com/track/5QFDqIgiyNkCiUVLM40CkD?si=be33eaf3419f4ff1", // 1973 - Rauli Badding Somerjoki - Paratiisi
  "037": "https://open.spotify.com/track/5fmvZgUFuUq1SnzT3S6y4o?si=fb61d1c45a624017", // 1973 - ABBA - Ring Ring
  "038": "https://open.spotify.com/track/6WCeFNVAXUtNczb7lqLiZU?si=c98d657e45d543c9", // 1973 - Elton John - Crocodile Rock
  "039": "https://open.spotify.com/track/2xSnGBBEUuoKJAbLBtuxDr?si=924d79b5beb2454c", // 1974 - Hurriganes - Get On
  "040": "https://open.spotify.com/track/3Dy4REq8O09IlgiwuHQ3sk?si=b3f0cbe59b2541e1", // 1974 - ABBA - Waterloo
  "041": "https://open.spotify.com/track/05gthcfKbcbJqWrq4HtgAp?si=9ef753231ff84ef3", // 1974 - Rauli Badding Somerjoki - Fiilaten ja höyläten
  "042": "https://open.spotify.com/track/3PQLYVskjUeRmRIfECsL0X?si=6f35276e3c0d4157", // 1974 - Bob Marley & The Wailers - No Woman, No Cry
  "043": "https://open.spotify.com/track/0zYNLHVVkTf1JEHPG1y6LM?si=5fcb8e09ac6444fa", // 1975 - Freeman - Ajetaan tandemilla
  "044": "https://open.spotify.com/track/2JiDi0qAXsPwhPqA2qaKGt?si=049f50fff4f546ec", // 1975 - Queen - Bohemian Rhapsody
  "045": "https://open.spotify.com/track/6hTcuIQa0sxrrByu9wTD7s?si=7acc86fa23ab4264", // 1975 - Bruce Springsteen - Born to Run
  "046": "https://open.spotify.com/track/5HQEmiV2lKnSO6qa2fsR7x?si=86e27efee6a84d4b", // 1975 - 10cc - I'm Not in Love
  "047": "https://open.spotify.com/track/0NHDGurGVugHacPrM1siDY?si=3e2ce720c2f74754", // 1976 - Hector - Lumi teki enkelin eteiseen
  "048": "https://open.spotify.com/track/0GjEhVFGZW8afUYGChu3Rr?si=5107266d119d4ab6", // 1976 - ABBA - Dancing Queen
  "049": "https://open.spotify.com/track/40riOy7x9W7GXjyGp4pjAv?si=3cdc5ea912314201", // 1976 - Eagles - Hotel California
  "050": "https://open.spotify.com/track/3WMbD1OyfKuwWDWMNbPQ4g?si=489dd753347a49a0", // 1976 - Boney M. - Daddy Cool
  "051": "https://open.spotify.com/track/7w9NEEQ6XZOszhzL5Q7qDw?si=1fb9f9627f114aff", // 1977 - Danny & Armi - Tahdon olla sulle hellä
  "052": "https://open.spotify.com/track/5ubvP9oKmxLUVq506fgLhk?si=e219f92089e5417b", // 1977 - Bee Gees - Stayin' Alive
  "053": "https://open.spotify.com/track/0ofHAoxe9vBkTCp2UQIavz?si=7306daf8644a46cc", // 1977 - Fleetwood Mac - Dreams
  "054": "https://open.spotify.com/track/2ELSVi4kwWOXgxiIC592tJ?si=e7d89df2da634ebc", // 1977 - Queen - We Will Rock You
  "055": "https://open.spotify.com/track/3weg6boubxVfDENjsrOTLv?si=395b7f561c454363", // 1978 - Kisu - Onnestain on puolet sinun
  "056": "https://open.spotify.com/track/7rIovIsXE6kMn629b7kDig?si=442fc0e00cff438a", // 1978 - Gloria Gaynor - I Will Survive
  "057": "https://open.spotify.com/track/5lWSa1rmuSL6OBPOnkAqoa?si=7437662355e94f53", // 1978 - Boney M. - Rasputin
  "058": "https://open.spotify.com/track/3PR0Y4RokWNXUOxg7qQPi1?si=6ce6c76e43234ad9", // 1978 - Village People - Y.M.C.A.
  "059": "https://open.spotify.com/track/0aO1Ud7mzJxcunG7K5QTsX?si=316dbc98bcc24173", // 1979 - Tuomari Nurmio - Valo yössä
  "060": "https://open.spotify.com/track/3vkQ5DAB1qQMYO4Mr9zJN6?si=ff19059e05e042b7", // 1979 - ABBA - Gimme! Gimme! Gimme!
  "061": "https://open.spotify.com/track/4gMgiXfqyzZLMhsksGmbQV?si=ae3086ffcb3349b7", // 1979 - Pink Floyd - Another Brick in the Wall
  "062": "https://open.spotify.com/track/1oYYd2gnWZYrt89EBXdFiO?si=22a5f52d77b446e0", // 1979 - The Police - Message in a Bottle

  // 1980-LUKU
  "063": "https://open.spotify.com/track/3am0osjbvjlmrxhHarxCjQ?si=4aaac1cc64bc4fcc", // 1980 - Maukka Perusjätkä - Vaatteet
  "064": "", // 1980 - ABBA - The Winner Takes It All
  "065": "", // 1980 - Queen - Another One Bites the Dust
  "066": "", // 1980 - Blondie - Call Me
  "067": "", // 1981 - Leevi and the Leavings - Pohjois-Karjala
  "068": "", // 1981 - Queen & David Bowie - Under Pressure
  "069": "", // 1981 - Kim Carnes - Bette Davis Eyes
  "070": "", // 1981 - Soft Cell - Tainted Love
  "071": "", // 1982 - Juice Leskinen Grand Slam - Kaksoiselämää
  "072": "", // 1982 - Michael Jackson - Billie Jean
  "073": "", // 1982 - Toto - Africa
  "074": "", // 1982 - Survivor - Eye of the Tiger
  "075": "", // 1983 - Eppu Normaali - Murheellisten laulujen maa
  "076": "", // 1983 - Eurythmics - Sweet Dreams
  "077": "", // 1983 - Bonnie Tyler - Total Eclipse of the Heart
  "078": "", // 1983 - The Police - Every Breath You Take
  "079": "", // 1984 - Dingo - Autiotalo
  "080": "", // 1984 - Wham! - Wake Me Up Before You Go-Go
  "081": "", // 1984 - Madonna - Like a Virgin
  "082": "", // 1984 - Prince - Purple Rain
  "083": "", // 1984 - Tuula Amberla - Lulu
  "084": "", // 1985 - Popeda - Kuuma kesä
  "085": "", // 1985 - a-ha - Take On Me
  "086": "", // 1985 - Europe - The Final Countdown
  "087": "", // 1985 - Dire Straits - Money for Nothing
  "088": "", // 1986 - Eppu Normaali - Vuonna 85
  "089": "", // 1986 - Bon Jovi - Livin' on a Prayer
  "090": "", // 1986 - Europe - Carrie
  "091": "", // 1986 - Cyndi Lauper - True Colors
  "092": "", // 1987 - Kirka - Surun pyyhit silmistäni
  "093": "", // 1987 - Guns N' Roses - Sweet Child O' Mine
  "094": "", // 1987 - Rick Astley - Never Gonna Give You Up
  "095": "", // 1987 - Whitney Houston - I Wanna Dance with Somebody
  "096": "", // 1988 - Leevi and the Leavings - Amalia
  "097": "", // 1988 - Bobby McFerrin - Don't Worry, Be Happy
  "098": "", // 1988 - Roxette - The Look
  "099": "", // 1989 - Yö - Joutsenlaulu
  "100": "", // 1989 - Madonna - Like a Prayer
  "101": "", // 1989 - Kaoma - Lambada

  // 1990-LUKU
  "102": "", // 1990 - Eppu Normaali - Tahroja paperilla
  "103": "", // 1990 - Sinéad O'Connor - Nothing Compares 2 U
  "104": "", // 1990 - MC Hammer - U Can't Touch This
  "105": "", // 1990 - Roxette - It Must Have Been Love
  "106": "", // 1991 - Hausmylly - Se mustamies
  "107": "", // 1991 - Nirvana - Smells Like Teen Spirit
  "108": "", // 1991 - Bryan Adams - (Everything I Do) I Do It for You
  "109": "", // 1991 - Roxette - Joyride
  "110": "", // 1992 - Neon 2 - Polku
  "111": "", // 1992 - Whitney Houston - I Will Always Love You
  "112": "", // 1992 - Haddaway - What Is Love
  "113": "", // 1992 - Dr. Alban - It's My Life
  "114": "", // 1993 - Apulanta - Mato
  "115": "", // 1993 - 4 Non Blondes - What's Up?
  "116": "", // 1993 - Ace of Base - All That She Wants
  "117": "", // 1994 - Apulanta - Teit meistä kauniin
  "118": "", // 1994 - The Cranberries - Zombie
  "119": "", // 1994 - Rednex - Cotton Eye Joe
  "120": "", // 1994 - Green Day - Basket Case
  "121": "", // 1995 - Raptori - Oi beibi
  "122": "", // 1995 - Oasis - Wonderwall
  "123": "", // 1995 - Los del Río - Macarena
  "124": "", // 1995 - Coolio - Gangsta's Paradise
  "125": "", // 1996 - Kaija Koo - Kuka keksi rakkauden
  "126": "", // 1996 - Spice Girls - Wannabe
  "127": "", // 1996 - No Doubt - Don't Speak
  "128": "", // 1996 - Fugees - Killing Me Softly
  "129": "", // 1997 - Aqua - Barbie Girl
  "130": "", // 1997 - The Verve - Bitter Sweet Symphony
  "131": "", // 1997 - Natalie Imbruglia - Torn
  "132": "", // 1997 - Robbie Williams - Angels
  "133": "", // 1998 - HIM - Join Me
  "134": "", // 1998 - Cher - Believe
  "135": "", // 1998 - Britney Spears - ...Baby One More Time
  "136": "", // 1998 - Goo Goo Dolls - Iris
  "137": "", // 1999 - Eiffel 65 - Blue (Da Ba Dee)
  "138": "", // 1999 - Lou Bega - Mambo No. 5
  "139": "", // 1999 - Ricky Martin - Livin' la Vida Loca

  // 2000-LUKU
  "140": "", // 2000 - Anssi Kela - Milla
  "141": "", // 2000 - Bon Jovi - It's My Life
  "142": "", // 2000 - Coldplay - Yellow
  "143": "", // 2000 - Daft Punk - One More Time
  "144": "", // 2000 - Eminem - The Real Slim Shady
  "145": "", // 2001 - The Rasmus - F-F-F-F-Falling
  "146": "", // 2001 - Shakira - Whenever, Wherever
  "147": "", // 2001 - Kylie Minogue - Can't Get You Out of My Head
  "148": "", // 2001 - Train - Drops of Jupiter
  "149": "", // 2002 - Eminem - Lose Yourself
  "150": "", // 2002 - Nelly - Hot in Herre
  "151": "", // 2002 - t.A.T.u. - All the Things She Said
  "152": "", // 2003 - PMMP - Rusketusraidat
  "153": "", // 2003 - Beyoncé - Crazy in Love
  "154": "", // 2003 - The White Stripes - Seven Nation Army
  "155": "", // 2003 - OutKast - Hey Ya!
  "156": "", // 2004 - Nightwish - Nemo
  "157": "", // 2004 - Usher - Yeah!
  "158": "", // 2004 - O-Zone - Dragostea Din Tei
  "159": "", // 2004 - Green Day - Boulevard of Broken Dreams
  "160": "", // 2005 - James Blunt - You're Beautiful
  "161": "", // 2005 - The Pussycat Dolls - Don't Cha
  "162": "", // 2005 - Rihanna - Pon de Replay
  "163": "", // 2006 - Poets of the Fall - Carnival of Rust
  "164": "", // 2006 - Shakira - Hips Don't Lie
  "165": "", // 2006 - Gnarls Barkley - Crazy
  "166": "", // 2006 - Justin Timberlake - SexyBack
  "167": "", // 2007 - Nightwish - Amaranth
  "168": "", // 2007 - Rihanna - Umbrella
  "169": "", // 2007 - Timbaland - The Way I Are
  "170": "", // 2008 - Happoradio - Puhu äänellä jonka kuulen
  "171": "", // 2008 - Katy Perry - I Kissed a Girl
  "172": "", // 2008 - Beyoncé - Single Ladies
  "173": "", // 2008 - Kings of Leon - Sex on Fire
  "174": "", // 2009 - Lady Gaga - Poker Face
  "175": "", // 2009 - The Black Eyed Peas - I Gotta Feeling
  "176": "", // 2009 - Owl City - Fireflies

  // 2010-LUKU
  "177": "", // 2010 - Jenni Vartiainen - Missä muruseni on
  "178": "", // 2010 - Shakira - Waka Waka
  "179": "", // 2010 - Rihanna - Only Girl (In the World)
  "180": "", // 2010 - Katy Perry - Firework
  "181": "", // 2011 - Poju - Poika (saunoo)
  "182": "", // 2011 - Adele - Rolling in the Deep
  "183": "", // 2011 - LMFAO - Party Rock Anthem
  "184": "", // 2011 - Gotye - Somebody That I Used to Know
  "185": "", // 2012 - JVG - Kran Turismo
  "186": "", // 2012 - PSY - Gangnam Style
  "187": "", // 2012 - Carly Rae Jepsen - Call Me Maybe
  "188": "", // 2012 - Loreen - Euphoria
  "189": "", // 2013 - Cheek - Timantit on ikuisia
  "190": "", // 2013 - Avicii - Wake Me Up
  "191": "", // 2013 - Daft Punk - Get Lucky
  "192": "", // 2013 - Robin Thicke - Blurred Lines
  "193": "", // 2014 - Haloo Helsinki! - Beibi
  "194": "", // 2014 - Pharrell Williams - Happy
  "195": "", // 2014 - Mark Ronson ft. Bruno Mars - Uptown Funk
  "196": "", // 2014 - Sia - Chandelier
  "197": "", // 2015 - Sanni - 2080-luvulla
  "198": "", // 2015 - Justin Bieber - Sorry
  "199": "", // 2015 - Adele - Hello
  "200": "", // 2015 - Major Lazer - Lean On
  "201": "", // 2016 - JVG - Hehkuu
  "202": "", // 2016 - Justin Timberlake - Can't Stop the Feeling!
  "203": "", // 2016 - The Chainsmokers ft. Halsey - Closer
  "204": "", // 2016 - Sia - Cheap Thrills
  "205": "", // 2017 - Reino Nordin - Antaudun
  "206": "", // 2017 - Luis Fonsi ft. Daddy Yankee - Despacito
  "207": "", // 2017 - Ed Sheeran - Shape of You
  "208": "", // 2017 - Dua Lipa - New Rules
  "209": "", // 2018 - Teflon Brothers - Hubba Bubba
  "210": "", // 2018 - Lady Gaga & Bradley Cooper - Shallow
  "211": "", // 2018 - Ava Max - Sweet but Psycho
  "212": "", // 2019 - JVG - Ikuinen vappu
  "213": "", // 2019 - Tones and I - Dance Monkey
  "214": "", // 2019 - Billie Eilish - Bad Guy
  "215": "", // 2019 - Lewis Capaldi - Someone You Loved

  // 2020-LUKU
  "216": "", // 2020 - BESS - Ram pam pam
  "217": "", // 2020 - The Weeknd - Blinding Lights
  "218": "", // 2020 - Dua Lipa - Don't Start Now
  "219": "", // 2020 - BTS - Dynamite
  "220": "", // 2021 - Blind Channel - Dark Side
  "221": "", // 2021 - Ed Sheeran - Bad Habits
  "222": "", // 2021 - The Kid LAROI & Justin Bieber - Stay
  "223": "", // 2022 - KUUMAA - Ylivoimainen
  "224": "", // 2022 - Harry Styles - As It Was
  "225": "", // 2022 - Taylor Swift - Anti-Hero
  "226": "", // 2023 - Käärijä - Cha Cha Cha
  "227": "", // 2023 - Miley Cyrus - Flowers
  "228": "", // 2023 - Dua Lipa - Dance the Night
  "229": "", // 2024 - Erika Vikman - Ruoska
  "230": "", // 2024 - Sabrina Carpenter - Espresso
  "231": "", // 2024 - Billie Eilish - Birds of a Feather
  "232": "", // 2024 - ROSÉ & Bruno Mars - APT.
  "233": "", // 2025 - Erika Vikman - Ich komme
  "234": "", // 2025 - Lady Gaga - Abracadabra
  "235": "", // 2025 - Alex Warren - Ordinary
};

