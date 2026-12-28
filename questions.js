// Add your own questions here. One per line:
//   Question|year
//   Question|year|Wikipedia page whose main picture goes with it
//   Question|year|Wikipedia page|Short question to ask when the picture IS the clue
// For animated movies and shows, leave the picture off instead of showing a voice actor or creator.
// To use one exact picture, put its Wikimedia Commons name instead: File:Example.jpg
// If a picture can't load, the first version of the question is asked instead.
const Q = {};
const parse = (s) => s.trim().split('\n').map((l) => {
  const [full, year, page, clue] = l.split('|').map((x) => x.trim());
  return { full, year: Number(year), page: page || null, clue: clue || null };
});

Q.history = parse(`
What year did the Titanic sink?|1912|RMS Titanic
What year did World War I begin?|1914|World War I
What year did American women win the right to vote with the 19th Amendment?|1920|Women's suffrage in the United States
What year did Charles Lindbergh fly solo across the Atlantic?|1927|Charles Lindbergh
What year did the stock market crash that led into the Great Depression?|1929|New York Stock Exchange Building
What year did the Empire State Building open?|1931|Empire State Building
What year was the photo Lunch atop a Skyscraper taken?|1932|Lunch atop a Skyscraper|What year was this famous photo taken?
What year was the photo Migrant Mother taken?|1936|Migrant Mother|What year was this famous photo taken?
What year did the Hindenburg airship burn?|1937|LZ 129 Hindenburg
What year did World War II begin in Europe?|1939|World War II
What year was Pearl Harbor attacked?|1941|USS Arizona Memorial
What year was D-Day?|1944|Normandy landings
What year was the photo Raising the Flag on Iwo Jima taken?|1945|Raising the Flag on Iwo Jima|What year was this famous photo taken?
What year did India gain independence from Britain?|1947|Jawaharlal Nehru
What year did the Korean War begin?|1950|Korean War
What year was Elizabeth II crowned Queen?|1953|Elizabeth II
What year did Rosa Parks refuse to give up her bus seat?|1955|Rosa Parks
What year did the Soviet Union launch Sputnik?|1957|Sputnik 1|What year was this launched into space?
What year did Alaska and Hawaii become US states?|1959|Denali
What year was the famous photo of Che Guevara taken?|1960|Guerrillero Heroico|What year was this famous photo taken?
What year did construction of the Berlin Wall begin?|1961|Berlin Wall
What year was the Cuban Missile Crisis?|1962|Cuban Missile Crisis
What year did Martin Luther King Jr. give his I Have a Dream speech?|1963|I Have a Dream|What year was this photo taken?
What year was the US Civil Rights Act signed?|1964|Civil Rights Act of 1964
What year was the photo Earthrise taken from lunar orbit?|1968|Earthrise|What year was this famous photo taken?
What year did humans first walk on the Moon?|1969|Apollo 11|What year was this mission?
What year was the first Earth Day?|1970|Earth Day
What year was the photo known as The Blue Marble taken?|1972|The Blue Marble|What year was this famous photo taken?
What year did Richard Nixon resign?|1974|Richard Nixon
What year did the Vietnam War end with the fall of Saigon?|1975|Vietnam War
What year did the US celebrate its Bicentennial?|1976|Liberty Bell
What year did Margaret Thatcher become Prime Minister?|1979|Margaret Thatcher
What year did Mount St. Helens erupt in Washington State?|1980|1980 eruption of Mount St. Helens|What year did this erupt?
What year did Sandra Day O'Connor join the US Supreme Court?|1981|Sandra Day O'Connor
What year did the space shuttle Challenger break apart?|1986|Space Shuttle Challenger
What year did the Berlin Wall fall?|1989|Brandenburg Gate
What year was the Hubble Space Telescope launched?|1990|Hubble Space Telescope|What year was this launched into space?
What year did Voyager 1 take the Pale Blue Dot photo of Earth?|1990|Pale Blue Dot|This tiny dot is Earth. What year was this photo taken?
What year was Nelson Mandela released from prison?|1990|Nelson Mandela
What year did the Soviet Union dissolve?|1991|Mikhail Gorbachev
What year did the Channel Tunnel open?|1994|Channel Tunnel
What year did Hubble take the first Pillars of Creation photo?|1995|Pillars of Creation
What year was Dolly the sheep born, the first mammal cloned from an adult cell?|1996|File:Dolly the sheep, National Museums of Scotland, Edinburgh - geograph.org.uk - 1301843.jpg|What year was this famous clone born?
What year did Google become a company?|1998|Googleplex
What year did Wikipedia launch?|2001|Jimmy Wales
What year did euro notes and coins enter circulation?|2002|Euro
What year did Facebook launch?|2004|Mark Zuckerberg
What year did Hurricane Katrina hit New Orleans?|2005|Hurricane Katrina
What year was Barack Obama first elected President?|2008|Barack Obama
What year did the Burj Khalifa open in Dubai?|2010|Burj Khalifa|What year did this building open?
What year were 33 Chilean miners rescued from underground?|2010|2010 Copiapó mining accident
What year was the White House Situation Room photo taken?|2011|Situation Room (photograph)|What year was this famous photo taken?
What year did the Curiosity rover land on Mars?|2012|Curiosity (rover)|What year did this land on Mars?
What year did the UK vote to leave the European Union?|2016|Palace of Westminster
What year did a total solar eclipse cross the US from Oregon to South Carolina?|2017|Solar eclipse of August 21, 2017|What year was this eclipse across the US?
What year was the first image of a black hole released?|2019|Messier 87
What year did fire badly damage Notre-Dame in Paris?|2019|Notre-Dame fire|What year did this happen?
What year did the WHO declare COVID-19 a pandemic?|2020|COVID-19
What year did the container ship Ever Given block the Suez Canal?|2021|2021 Suez Canal obstruction|What year did this ship get stuck?
What year was Charles III crowned King?|2023|Charles III
`);

Q.popculture = parse(`
What year did the board game Monopoly go on sale from Parker Brothers?|1935|Monopoly (game)|What year did Parker Brothers start selling this game?
What year did the Slinky first go on sale?|1945|Slinky|What year did this toy first go on sale?
What year did Mr. Potato Head go on sale?|1952|Mr. Potato Head|What year did this toy go on sale?
What year did the first McDonald's under Ray Kroc open in Illinois?|1955|Ray Kroc
What year did the Hula Hoop craze sweep America?|1958|Hula hoop|What year did this toy become a giant craze?
What year was the modern LEGO brick patented?|1958|File:Lego Color Bricks.jpg|What year was this toy's modern brick patented?
What year did the Barbie doll debut?|1959|Barbie|What year did this doll debut?
What year did the Etch A Sketch go on sale?|1960|Etch A Sketch|What year did this toy go on sale?
What year did the Easy-Bake Oven go on sale?|1963|File:Premier model Easy Bake oven cropped.jpg|What year did this toy go on sale?
What year was the lava lamp launched?|1963|Lava lamp|What year did this item launch?
What year did G.I. Joe go on sale?|1964|G.I. Joe|What year did this toy go on sale?
What year did the Ford Mustang debut?|1964|Ford Mustang (first generation)|What year did this car debut?
What year did Twister go on sale?|1966|Twister (game)|What year did this game go on sale?
What year did the first Hot Wheels cars go on sale?|1968|File:Hot Wheels Modellauto.jpg|What year did these toys go on sale?
What year did Pong arrive in arcades?|1972|Pong|What year did this arrive in arcades?
What year did Polaroid introduce the folding SX-70 camera?|1972|Polaroid SX-70|What year was this camera introduced?
What year was the Pet Rock craze?|1975|Pet Rock|What year was this item a holiday craze?
What year did the Atari 2600 go on sale?|1977|Atari 2600|What year did this go on sale?
What year did Simon, the electronic memory game, debut?|1978|Simon (game)|What year did this game debut?
What year did Speak & Spell debut?|1978|Speak & Spell (toy)|What year did this toy debut?
What year did Sony release the first Walkman?|1979|File:Original Sony Walkman TPS-L2.JPG|What year did the first one of these go on sale?
What year was Pac-Man released?|1980|Pac-Man
What year did the Rubik's Cube go on sale worldwide?|1980|Rubik's Cube|What year did this puzzle go on sale worldwide?
What year did the DeLorean car go into production?|1981|DMC DeLorean|What year did this car go into production?
What year did the Commodore 64 go on sale?|1982|Commodore 64|What year did this computer go on sale?
What year did the first handheld cell phone go on sale to the public?|1983|Motorola DynaTAC|What year did this phone go on sale?
What year did Apple introduce the first Macintosh?|1984|Macintosh 128K|What year did this computer debut?
What year did Transformers toys arrive in the US?|1984|Transformers
What year did Coca-Cola launch New Coke?|1985|New Coke|What year did this drink launch?
What year did the Nintendo Entertainment System reach US stores?|1985|Nintendo Entertainment System|What year did this first reach US stores?
What year did Nintendo release the original Game Boy?|1989|Game Boy|What year was this released?
What year did the Super Nintendo reach US stores?|1991|Super Nintendo Entertainment System|What year did this reach US stores?
What year did the first PlayStation go on sale in Japan?|1994|File:PSX-Console-wController.jpg|What year did this first go on sale in Japan?
What year was the Macarena a number one hit in the US?|1996|Los del Río
What year did Tamagotchi debut in Japan?|1996|Tamagotchi|What year did this toy debut in Japan?
What year did the Nintendo 64 come out?|1996|Nintendo 64|What year did this come out?
What year was the first Harry Potter book published in the UK?|1997|J. K. Rowling
What year did Furby debut?|1998|Furby|What year did this toy debut?
What year did the world worry about the Y2K bug as the clocks rolled over at year's end?|1999|Year 2000 problem
What year did Apple release the first iPod?|2001|IPod Classic|What year did the first one of these come out?
What year did the original Xbox come out?|2001|Xbox (console)|What year did this come out?
What year was the first YouTube video uploaded?|2005|Jawed Karim
What year did the Nintendo Wii come out?|2006|Wii|What year did this come out?
What year was the first tweet sent?|2006|Jack Dorsey
What year did the first iPhone go on sale?|2007|IPhone (1st generation)|What year did this phone go on sale?
What year did the first Amazon Kindle go on sale?|2007|Amazon Kindle|What year did the first one of these go on sale?
What year did the first iPad go on sale?|2010|IPad (1st generation)|What year did this go on sale?
What year did Instagram launch?|2010|Kevin Systrom
What year did the Ice Bucket Challenge take over social media?|2014|Ice Bucket Challenge|What year did this challenge take over social media?
What year did Hamilton open on Broadway?|2015|Lin-Manuel Miranda
What year was the fidget spinner craze?|2017|Fidget spinner|What year was this toy a craze?
What year did the Nintendo Switch come out?|2017|File:Nintendo-Switch-wJoyCons-BlRd-Standing-FL.jpg|What year did this come out?
What year did the Area 51 raid become a joke that drew thousands?|2019|Storm Area 51
What year did ChatGPT launch?|2022|Sam Altman
What year did the first Tesla Cybertrucks reach customers?|2023|Tesla Cybertruck|What year did the first of these reach customers?
`);

Q.movies = parse(`
What year were the first Academy Awards held?|1929|Hollywood Roosevelt Hotel
What year did the original King Kong hit theaters?|1933|Fay Wray
What year did Disney premiere Snow White and the Seven Dwarfs?|1937
What year did The Wizard of Oz come out?|1939|Ruby slippers|What year did the movie that made these famous come out?
What year did Citizen Kane come out?|1941|Orson Welles
What year did Casablanca premiere?|1942|Humphrey Bogart
What year did It's a Wonderful Life premiere?|1946|James Stewart
What year did Singin' in the Rain come out?|1952|Gene Kelly
What year did the original Godzilla come out in Japan?|1954|Godzilla
What year did Some Like It Hot come out?|1959|Marilyn Monroe
What year did Psycho come out?|1960|Alfred Hitchcock
What year did the first James Bond movie, Dr. No, come out?|1962|Sean Connery
What year did Mary Poppins come out?|1964|Julie Andrews
What year did The Sound of Music hit theaters?|1965|Salzburg
What year did 2001: A Space Odyssey premiere?|1968|Stanley Kubrick
What year did The Godfather come out?|1972|Marlon Brando
What year did The Exorcist come out?|1973|The Exorcist steps
What year did Jaws come out?|1975|Great white shark
What year did Rocky come out?|1976|Rocky Steps|What year did the movie that made these steps famous come out?
What year did the first Star Wars movie come out?|1977|George Lucas
What year did Grease hit theaters?|1978|Olivia Newton-John
What year did Alien come out?|1979|Sigourney Weaver
What year did The Empire Strikes Back come out?|1980|Mark Hamill
What year did Raiders of the Lost Ark come out?|1981|Harrison Ford
What year did E.T. the Extra-Terrestrial come out?|1982|Steven Spielberg
What year did Ghostbusters come out?|1984|Firehouse, Hook & Ladder Company 8|What year did the movie that made this firehouse famous come out?
What year did Back to the Future come out?|1985|DeLorean time machine|What year did the movie starring this car come out?
What year did Top Gun come out?|1986|Grumman F-14 Tomcat|What year did the hit movie starring this jet come out?
What year did Dirty Dancing come out?|1987|Patrick Swayze
What year did Die Hard come out?|1988|Fox Plaza (Los Angeles)|What year did the action movie set in this tower come out?
What year did Home Alone come out?|1990|Macaulay Culkin
What year did The Silence of the Lambs come out?|1991|Anthony Hopkins
What year did Jurassic Park come out?|1993|Tyrannosaurus
What year did Pulp Fiction come out?|1994|Quentin Tarantino
What year did Forrest Gump come out?|1994|Tom Hanks
What year did the first Toy Story come out?|1995
What year did James Cameron's Titanic come out?|1997|James Cameron
What year did The Matrix come out?|1999|Keanu Reeves
What year did Gladiator come out?|2000|Colosseum
What year did the first Lord of the Rings movie come out?|2001|Hobbiton Movie Set|What year did the first movie filmed on this set come out?
What year did the first Harry Potter movie come out?|2001|Daniel Radcliffe
What year did Finding Nemo come out?|2003|Ocellaris clownfish|What year did the Pixar movie about this kind of fish come out?
What year did Mean Girls come out?|2004|Tina Fey
What year did The Dark Knight come out?|2008|Christopher Nolan
What year did the first Avatar movie come out?|2009|Sam Worthington
What year did The Social Network come out?|2010|Jesse Eisenberg
What year did the first Avengers movie come out?|2012|Robert Downey Jr.
What year did Frozen come out?|2013
What year did La La Land come out?|2016|Griffith Observatory
What year did Black Panther come out?|2018|Chadwick Boseman
What year did Parasite win Best Picture at the Oscars?|2020|Bong Joon Ho
What year did Top Gun: Maverick come out?|2022|Tom Cruise
What year did Barbie and Oppenheimer open on the same day?|2023|Greta Gerwig
`);

Q.fashion = parse(`
What year did nylon stockings go on sale across the US?|1940|Nylon stockings|What year did these go on sale across the US?
What year was the modern bikini introduced in Paris?|1946|Bikini|What year was this style introduced in Paris?
What year did Christian Dior launch the New Look?|1947|Christian Dior
What year did Chanel introduce the 2.55 quilted handbag?|1955|Chanel 2.55|What year was this handbag introduced?
What year did Marilyn Monroe's white dress blow up in The Seven Year Itch, on screen?|1955|Marilyn Monroe
What year did Grace Kelly marry in her famous lace wedding gown?|1956|Grace Kelly
What year did Dr. Martens release its first boot?|1960|File:Pair of brown Dr Martens 1460 boots.jpg|What year did this brand release its first boot?
What year did Audrey Hepburn wear the little black dress in Breakfast at Tiffany's?|1961|Audrey Hepburn
What year did Jackie Kennedy wear her famous pink suit in Dallas?|1963|Jacqueline Kennedy Onassis
What year did Yves Saint Laurent show his Mondrian dresses?|1965|Yves Saint Laurent (designer)
What year was Twiggy named The Face of the year?|1966|Twiggy
What year did the first Vans store open?|1966|Vans|What year did this shoe brand open its first store?
What year did Ralph Lauren start his Polo line with neckties?|1967|Ralph Lauren
What year was the Nike Swoosh designed?|1971|Swoosh|What year was this logo designed?
What year did Diane von Furstenberg introduce the wrap dress?|1974|Diane von Fürstenberg
What year did Farrah Fawcett's red swimsuit poster come out?|1976|Farrah Fawcett
What year did Brooke Shields star in the Calvin Klein jeans ads?|1980|Brooke Shields
What year did Lady Diana marry in her famous puff-sleeved gown?|1981|Wedding dress of Lady Diana Spencer
What year did the first Swatch watches go on sale?|1983
What year did Casio release the first G-Shock watch?|1983|File:CASIO G-Shock.jpg|What year did the first one of these come out?
What year did the first Air Jordan sneakers go on sale to the public?|1985|File:Game Worn Air Jordan 1s.jpg|What year did the first pair of these go on sale to the public?
What year did Nike release the first Air Max shoe?|1987|Nike Air Max|What year did the first pair in this line come out?
What year did Anna Wintour become editor of American Vogue?|1988|Anna Wintour
What year did Madonna wear the cone bra on her Blond Ambition tour?|1990|Madonna
What year did Princess Diana wear the so-called revenge dress?|1994|Diana, Princess of Wales
What year was the first Victoria's Secret Fashion Show?|1995|Tyra Banks
What year did Sex and the City start showing off Manolo Blahniks?|1998|Sarah Jessica Parker
What year did Jennifer Lopez wear the plunging green Versace dress to the Grammys?|2000|Jennifer Lopez
What year did Björk wear a swan dress to the Oscars?|2001|Björk
What year were the first Crocs sold?|2002|File:Crocs-synthetic-clogs.jpg|What year were the first of these sold?
What year did Project Runway debut?|2004|Heidi Klum
What year did the yellow Livestrong wristband come out?|2004|File:Livestrong wristband.jpg|What year did this wristband come out?
What year did The Devil Wears Prada come out in theaters?|2006|Meryl Streep
What year did Lady Gaga wear a dress made of raw meat?|2010|Lady Gaga
What year did Kate Middleton marry in a lace Alexander McQueen gown?|2011|Catherine, Princess of Wales
What year did President Obama's tan suit make headlines?|2014|Barack Obama tan suit controversy|What year did this suit make headlines?
What year did Rihanna wear a huge yellow cape to the Met Gala?|2015|Rihanna
What year did the first Apple Watch go on sale?|2015|Apple Watch|What year did the first one of these go on sale?
What year did Rihanna launch Fenty Beauty?|2017|Rihanna
What year did Kim Kardashian wear Marilyn Monroe's dress to the Met Gala?|2022|Kim Kardashian
`);

Q.television = parse(`
What year did I Love Lucy debut?|1951|Lucille Ball
What year did The Tonight Show debut on NBC?|1954|Steve Allen
What year did the TV dinner become a hit after Swanson launched it nationally?|1954|TV dinner|What year did Swanson take this national?
What year did The Twilight Zone debut?|1959|Rod Serling
What year did The Andy Griffith Show debut?|1960|Andy Griffith
What year did Doctor Who first air?|1963|TARDIS|What year did the show famous for this box first air?
What year did Bewitched debut?|1964|Elizabeth Montgomery
What year did Gilligan's Island debut?|1964|Bob Denver
What year did the original Star Trek series debut?|1966|Leonard Nimoy
What year did the live-action Batman series with Adam West debut?|1966|File:Batmobile 2 (5928377977).jpg|What year did the TV show starring the classic version of this car debut?
What year did Mister Rogers' Neighborhood debut nationally?|1968|Fred Rogers
What year did Sesame Street debut?|1969|Jim Henson
What year did The Brady Bunch debut?|1969|Florence Henderson
What year did The Mary Tyler Moore Show debut?|1970|Mary Tyler Moore
What year did All in the Family debut?|1971|Carroll O'Connor
What year did M*A*S*H debut?|1972|Alan Alda
What year did Happy Days debut?|1974|Henry Winkler
What year did Saturday Night Live debut?|1975|Lorne Michaels
What year did the miniseries Roots air?|1977|LeVar Burton
What year did CNN launch?|1980|Ted Turner
What year did viewers find out who shot J.R. on Dallas?|1980|Larry Hagman
What year did MTV launch?|1981|MTV
What year did Cheers debut?|1982|Cheers Beacon Hill|What year did the sitcom inspired by this bar debut?
What year did the final episode of M*A*S*H air?|1983|Alan Alda
What year did The Golden Girls debut?|1985|Betty White
What year did The Oprah Winfrey Show go national?|1986|Oprah Winfrey
What year did The Simpsons begin as its own half-hour series?|1989
What year did Twin Peaks debut?|1990|David Lynch
What year did The Fresh Prince of Bel-Air debut?|1990|Will Smith
What year did The X-Files debut?|1993|Gillian Anderson
What year did Friends debut?|1994|Jennifer Aniston
What year did South Park debut?|1997
What year did the Seinfeld finale air?|1998|Tom's Restaurant|What year did the sitcom that showed this diner air its finale?
What year did The Sopranos debut?|1999|James Gandolfini
What year did SpongeBob SquarePants debut?|1999
What year did Survivor debut in the US?|2000|Jeff Probst
What year did American Idol debut?|2002|Simon Cowell
What year did the Friends finale air?|2004|Matthew Perry
What year did Lost debut?|2004|Oahu
What year did the US version of The Office debut?|2005|Steve Carell
What year did Mad Men debut?|2007|Jon Hamm
What year did Breaking Bad debut?|2008|Bryan Cranston
What year did Modern Family debut?|2009|Sofía Vergara
What year did The Walking Dead debut?|2010|Andrew Lincoln
What year did Downton Abbey first air in the UK?|2010|Highclere Castle|What year did the drama filmed at this house first air in the UK?
What year did Game of Thrones debut?|2011|Peter Dinklage
What year did Stranger Things debut?|2016|Millie Bobby Brown
What year did Game of Thrones end?|2019|Emilia Clarke
What year did Tiger King become a lockdown hit?|2020|Tiger
What year did Squid Game debut?|2021|Lee Jung-jae
What year did Wednesday debut on Netflix?|2022|Jenna Ortega
What year did Succession end?|2023|Brian Cox (actor)
`);

Q.sports = parse(`
What year were the first Winter Olympics held, in Chamonix?|1924|Chamonix
What year was the first FIFA World Cup played?|1930|Estadio Centenario|This stadium was built for the first World Cup. What year was that?
What year did Jesse Owens win four gold medals in Berlin?|1936|Jesse Owens
What year did Joe DiMaggio hit safely in 56 straight games?|1941|Joe DiMaggio
What year did Jackie Robinson break baseball's color barrier?|1947|Jackie Robinson
What year did the board game Scrabble get its name?|1948|Scrabble|What year did this game get its name?
What year did Hillary and Norgay reach the top of Mount Everest?|1953|Mount Everest
What year did Roger Bannister run the first sub-four-minute mile?|1954|Roger Bannister
What year did Disneyland open in California?|1955|Sleeping Beauty Castle|What year did the park with this castle open?
What year did Don Larsen pitch a perfect game in the World Series?|1956|Don Larsen
What year did Pelé win his first World Cup?|1958|Pelé
What year did Wilt Chamberlain score 100 points in one game?|1962|Wilt Chamberlain
What year did Cassius Clay, later Muhammad Ali, first beat Sonny Liston?|1964|Muhammad Ali
What year was pickleball invented?|1965|Pickleball|What year was this game invented?
What year did England win the men's World Cup?|1966|Bobby Moore
What year was the first Super Bowl played?|1967|Vince Lombardi Trophy|What year was the first game played for this trophy?
What year did Joe Namath guarantee a Super Bowl win and deliver?|1969|Joe Namath
What year was the first New York City Marathon?|1970|File:New York marathon Verrazano bridge.jpg|What year was this race first run?
What year did Walt Disney World open in Florida?|1971|Cinderella Castle|What year did the Florida park with this castle open?
What year did Secretariat win the Triple Crown?|1973|Secretariat (horse)|What year did this horse win the Triple Crown?
What year did Billie Jean King beat Bobby Riggs in the Battle of the Sexes?|1973|Billie Jean King
What year did Hank Aaron pass Babe Ruth's home run record?|1974|Hank Aaron
What year was Dungeons & Dragons first published?|1974|Dungeons & Dragons|What year was this game first published?
What year did Ali and Frazier fight the Thrilla in Manila?|1975|Joe Frazier
What year did Nadia Comaneci score the first Olympic perfect 10 in gymnastics?|1976|Nadia Comăneci
What year did the US hockey team pull off the Miracle on Ice?|1980|Herb Brooks
What year did Jane Fonda's first workout video come out?|1982|Jane Fonda
What year did Epcot open?|1982|Spaceship Earth (Epcot)|What year did the park with this giant sphere open?
What year did Michael Jordan join the Chicago Bulls?|1984|Michael Jordan
What year did the Chicago Bears win their first Super Bowl?|1986|Mike Ditka
What year did Maradona score the Hand of God goal?|1986|Diego Maradona
What year did Wayne Gretzky get traded to the Los Angeles Kings?|1988|Wayne Gretzky
What year did Buster Douglas knock out Mike Tyson?|1990|Mike Tyson
What year did the original Dream Team win Olympic basketball gold?|1992|1992 United States men's Olympic basketball team
What year did a players' strike cancel the World Series?|1994|Commissioner's Trophy (MLB)
What year did Cal Ripken Jr. break the consecutive games record?|1995|Cal Ripken Jr.
What year were the first X Games held?|1995|Tony Hawk
What year did Tiger Woods win his first Masters?|1997|Tiger Woods
What year did the WNBA play its first season?|1997|Lisa Leslie
What year did Mark McGwire and Sammy Sosa chase the home run record?|1998|Mark McGwire
What year did Brandi Chastain score the winning World Cup penalty kick?|1999|Brandi Chastain
What year did Tom Brady win his first Super Bowl?|2002|Tom Brady
What year did the Boston Red Sox end the Curse of the Bambino?|2004|Fenway Park
What year did Zinedine Zidane headbutt his way out of the World Cup final?|2006|Zinedine Zidane
What year did Michael Phelps win eight golds at one Olympics?|2008|Michael Phelps
What year did the Bird's Nest stadium host the Summer Olympics?|2008|Beijing National Stadium|What year did this stadium host the Summer Olympics?
What year did Usain Bolt run 100 meters in 9.58 seconds?|2009|Usain Bolt
What year did South Africa host the men's World Cup?|2010|File:Vuvuzela-DD.jpg|What year was this the sound of the World Cup?
What year did London host its most recent Summer Olympics?|2012|London Stadium
What year did Germany beat Brazil 7-1 at the World Cup?|2014|Mineirão
What year did American Pharoah win the Triple Crown?|2015|American Pharoah|What year did this horse win the Triple Crown?
What year did the Chicago Cubs end their 108-year title drought?|2016|Wrigley Field
What year did Pokémon Go launch?|2016|Pokémon Go
What year did the Philadelphia Eagles win their first Super Bowl?|2018|Nick Foles
What year did Tiger Woods win his fifth Masters?|2019|Augusta National Golf Club
What year were the delayed Tokyo Summer Olympics held?|2021|Japan National Stadium
What year did Lionel Messi win the World Cup?|2022|Lionel Messi
What year did LeBron James become the NBA's all-time leading scorer?|2023|LeBron James
What year did Paris host the Summer Olympics for the third time?|2024|Eiffel Tower
`);

Q.musicart = parse(`
What year did Gershwin premiere Rhapsody in Blue?|1924|George Gershwin
What year did Grant Wood paint American Gothic?|1930|American Gothic|What year was this painted?
What year did Dalí paint The Persistence of Memory?|1931|Salvador Dalí
What year did Picasso paint Guernica?|1937|Pablo Picasso
What year was the carving of Mount Rushmore finished?|1941|Mount Rushmore|What year was carving finished on this?
What year did Edward Hopper paint Nighthawks?|1942|Nighthawks (Hopper)|What year was this painted?
What year did the Fender Stratocaster go on sale?|1954|Fender Stratocaster|What year did this guitar go on sale?
What year did Elvis Presley release Heartbreak Hotel?|1956|Elvis Presley
What year did the Guggenheim Museum open in New York?|1959|Solomon R. Guggenheim Museum|What year did this museum open?
What year did Andy Warhol first show his Campbell's Soup Cans?|1962|Andy Warhol
What year did the Beatles first play The Ed Sullivan Show?|1964|The Beatles
What year did Bob Dylan go electric at the Newport Folk Festival?|1965|Bob Dylan
What year was the Gateway Arch in St. Louis completed?|1965|Gateway Arch|What year was this completed?
What year did the Beatles release Sgt. Pepper's?|1967|Paul McCartney
What year was the Woodstock festival?|1969|Woodstock|What year was this festival?
What year did Elvis meet President Nixon at the White House?|1970|Elvis Presley
What year did the Beatles publicly break up?|1970|John Lennon
What year did Pink Floyd release The Dark Side of the Moon?|1973|Pink Floyd
What year did the Sydney Opera House open?|1973|Sydney Opera House|What year did this building open?
What year did Queen release Bohemian Rhapsody?|1975|Freddie Mercury
What year did Fleetwood Mac release Rumours?|1977|Fleetwood Mac
What year did Michael Jackson release the album Thriller?|1982|Michael Jackson
What year did the first CDs and CD players go on sale in Japan?|1982|File:CD autolev crop.jpg|What year did these first go on sale, in Japan?
What year did Prince release Purple Rain?|1984|Prince (musician)
What year was the Live Aid concert?|1985|Bob Geldof
What year did Guns N' Roses release Appetite for Destruction?|1987|Slash (musician)
What year did the Louvre Pyramid open in Paris?|1989|Louvre Pyramid|What year did this open?
What year did Nirvana release Nevermind?|1991|Dave Grohl
What year did Whitney Houston release I Will Always Love You?|1992|Whitney Houston
What year did the Spice Girls release Wannabe?|1996|Spice Girls
What year did the Guggenheim Museum Bilbao open?|1997|Guggenheim Museum Bilbao|What year did this museum open?
What year did Britney Spears release ...Baby One More Time as a single?|1998|Britney Spears
What year did Napster launch?|1999|Shawn Fanning
What year did Eminem release Lose Yourself?|2002|Eminem
What year did Beyoncé release her first solo album?|2003|Beyoncé
What year did Green Day release American Idiot?|2004|Green Day
What year did Chicago's Cloud Gate, the Bean, get its formal dedication?|2006|Cloud Gate|What year was this sculpture formally dedicated?
What year did Amy Winehouse release Back to Black?|2006|Amy Winehouse
What year did Taylor Swift release her first album?|2006|Taylor Swift
What year did Adele release the album 21?|2011|Adele
What year did Gangnam Style become a worldwide hit?|2012|Psy
What year did a Banksy shred itself right after being auctioned?|2018|Banksy
What year did Lil Nas X release Old Town Road?|2018|Lil Nas X
What year did Taylor Swift start the Eras Tour?|2023|Taylor Swift
`);

Q.obituaries = parse(`
What year did Rudolph Valentino die?|1926|Rudolph Valentino
What year did Harry Houdini die?|1926|Harry Houdini
What year did Thomas Edison die?|1931|Thomas Edison
What year did Franklin D. Roosevelt die?|1945|Franklin D. Roosevelt
What year did Mahatma Gandhi die?|1948|Mahatma Gandhi
What year did Babe Ruth die?|1948|Babe Ruth
What year did Frida Kahlo die?|1954|Frida Kahlo
What year did Albert Einstein die?|1955|Albert Einstein
What year did James Dean die?|1955|James Dean
What year did Humphrey Bogart die?|1957|Humphrey Bogart
What year did Buddy Holly die?|1959|Buddy Holly
What year did Ernest Hemingway die?|1961|Ernest Hemingway
What year did Marilyn Monroe die?|1962|Marilyn Monroe
What year did John F. Kennedy die?|1963|John F. Kennedy
What year did Winston Churchill die?|1965|Winston Churchill
What year did Malcolm X die?|1965|Malcolm X
What year did Walt Disney die?|1966|Walt Disney
What year did Martin Luther King Jr. die?|1968|Martin Luther King Jr.
What year did Judy Garland die?|1969|Judy Garland
What year did Jimi Hendrix die?|1970|Jimi Hendrix
What year did Janis Joplin die?|1970|Janis Joplin
What year did Jim Morrison die?|1971|Jim Morrison
What year did Louis Armstrong die?|1971|Louis Armstrong
What year did Coco Chanel die?|1971|Coco Chanel
What year did Bruce Lee die?|1973|Bruce Lee
What year did Pablo Picasso die?|1973|Pablo Picasso
What year did Elvis Presley die?|1977|Elvis Presley
What year did Charlie Chaplin die?|1977|Charlie Chaplin
What year did John Wayne die?|1979|John Wayne
What year did Alfred Hitchcock die?|1980|Alfred Hitchcock
What year did John Lennon die?|1980|John Lennon
What year did Bob Marley die?|1981|Bob Marley
What year did Grace Kelly die?|1982|Grace Kelly
What year did Marvin Gaye die?|1984|Marvin Gaye
What year did Andy Warhol die?|1987|Andy Warhol
What year did Lucille Ball die?|1989|Lucille Ball
What year did Bette Davis die?|1989|Bette Davis
What year did Jim Henson die?|1990|Jim Henson
What year did Keith Haring die?|1990|Keith Haring
What year did Miles Davis die?|1991|Miles Davis
What year did Freddie Mercury die?|1991|Freddie Mercury
What year did Audrey Hepburn die?|1993|Audrey Hepburn
What year did Richard Nixon die?|1994|Richard Nixon
What year did Kurt Cobain die?|1994|Kurt Cobain
What year did Jacqueline Kennedy Onassis die?|1994|Jacqueline Kennedy Onassis
What year did Jerry Garcia die?|1995|Jerry Garcia
What year did Selena die?|1995|Selena
What year did Tupac Shakur die?|1996|Tupac Shakur
What year did The Notorious B.I.G. die?|1997|The Notorious B.I.G.
What year did Princess Diana die?|1997|Diana, Princess of Wales
What year did Mother Teresa die?|1997|Mother Teresa
What year did Gianni Versace die?|1997|Gianni Versace
What year did Frank Sinatra die?|1998|Frank Sinatra
What year did Joe DiMaggio die?|1999|Joe DiMaggio
What year did Dale Earnhardt die?|2001|Dale Earnhardt
What year did George Harrison die?|2001|George Harrison
What year did Fred Rogers, TV's Mister Rogers, die?|2003|Fred Rogers
What year did Johnny Cash die?|2003|Johnny Cash
What year did Ronald Reagan die?|2004|Ronald Reagan
What year did Julia Child die?|2004|Julia Child
What year did Johnny Carson die?|2005|Johnny Carson
What year did Rosa Parks die?|2005|Rosa Parks
What year did Steve Irwin, the Crocodile Hunter, die?|2006|Steve Irwin
What year did James Brown die?|2006|James Brown
What year did Heath Ledger die?|2008|Heath Ledger
What year did Michael Jackson die?|2009|Michael Jackson
What year did Farrah Fawcett die?|2009|Farrah Fawcett
What year did Alexander McQueen die?|2010|Alexander McQueen
What year did Elizabeth Taylor die?|2011|Elizabeth Taylor
What year did Amy Winehouse die?|2011|Amy Winehouse
What year did Steve Jobs die?|2011|Steve Jobs
What year did Whitney Houston die?|2012|Whitney Houston
What year did Neil Armstrong die?|2012|Neil Armstrong
What year did Nelson Mandela die?|2013|Nelson Mandela
What year did Maya Angelou die?|2014|Maya Angelou
What year did Robin Williams die?|2014|Robin Williams
What year did Leonard Nimoy die?|2015|Leonard Nimoy
What year did Yogi Berra die?|2015|Yogi Berra
What year did David Bowie die?|2016|David Bowie
What year did Prince die?|2016|Prince (musician)
What year did Muhammad Ali die?|2016|Muhammad Ali
What year did Carrie Fisher die?|2016|Carrie Fisher
What year did Tom Petty die?|2017|Tom Petty
What year did Stephen Hawking die?|2018|Stephen Hawking
What year did Aretha Franklin die?|2018|Aretha Franklin
What year did Stan Lee die?|2018|Stan Lee
What year did Karl Lagerfeld die?|2019|Karl Lagerfeld
What year did Kobe Bryant die?|2020|Kobe Bryant
What year did Chadwick Boseman die?|2020|Chadwick Boseman
What year did Ruth Bader Ginsburg die?|2020|Ruth Bader Ginsburg
What year did Eddie Van Halen die?|2020|Eddie Van Halen
What year did Alex Trebek die?|2020|Alex Trebek
What year did Betty White die?|2021|Betty White
What year did Sidney Poitier die?|2022|Sidney Poitier
What year did Olivia Newton-John die?|2022|Olivia Newton-John
What year did Queen Elizabeth II die?|2022|Elizabeth II
What year did Pelé die?|2022|Pelé
What year did Vivienne Westwood die?|2022|Vivienne Westwood
What year did Tina Turner die?|2023|Tina Turner
What year did Tony Bennett die?|2023|Tony Bennett
What year did Jimmy Buffett die?|2023|Jimmy Buffett
What year did Matthew Perry die?|2023|Matthew Perry
What year did James Earl Jones die?|2024|James Earl Jones
What year did Quincy Jones die?|2024|Quincy Jones
What year did Jimmy Carter die?|2024|Jimmy Carter
What year did George Foreman die?|2025|George Foreman
What year did Ozzy Osbourne die?|2025|Ozzy Osbourne
What year did Hulk Hogan die?|2025|Hulk Hogan
What year did Robert Redford die?|2025|Robert Redford
What year did Jane Goodall die?|2025|Jane Goodall
What year did Diane Keaton die?|2025|Diane Keaton
`);

// Offline backup for "Happened Today": MM-DD|event|year
Q.dated = `
01-01|The euro was launched as a currency.|1999
01-09|Steve Jobs unveiled the first iPhone.|2007
01-15|The Miracle on the Hudson: a jet landed safely on the river.|2009
02-09|The Beatles made their Ed Sullivan Show debut.|1964
02-11|Nelson Mandela walked out of prison.|1990
02-22|The US hockey team pulled off the Miracle on Ice.|1980
03-10|The TV series Buffy the Vampire Slayer debuted.|1997
03-11|The WHO declared COVID-19 a pandemic.|2020
03-31|The Matrix opened in US theaters.|1999
04-12|Yuri Gagarin became the first human in space.|1961
04-15|Jackie Robinson played his first game for the Dodgers.|1947
04-24|The Hubble Space Telescope was launched.|1990
05-06|Roger Bannister ran the first sub-four-minute mile.|1954
05-25|The first Star Wars movie opened.|1977
05-29|Hillary and Norgay reached the top of Mount Everest.|1953
06-06|Allied troops landed in Normandy on D-Day.|1944
06-20|Jaws opened in US theaters.|1975
06-25|Michael Jackson died.|2009
07-13|The Live Aid concerts took place.|1985
07-20|Apollo 11 landed on the Moon.|1969
07-29|Prince Charles married Lady Diana Spencer.|1981
08-01|MTV went on the air.|1981
08-13|Construction of the Berlin Wall began.|1961
08-28|Martin Luther King Jr. gave his I Have a Dream speech.|1963
09-08|The original Star Trek series debuted.|1966
09-18|Jimi Hendrix died.|1970
09-24|Nirvana released Nevermind in the US.|1991
10-01|Walt Disney World opened in Florida.|1971
10-04|The Soviet Union launched Sputnik.|1957
10-23|Apple introduced the first iPod.|2001
11-09|The Berlin Wall opened.|1989
11-10|Sesame Street debuted.|1969
11-22|The first Toy Story opened in US theaters.|1995
12-01|Rosa Parks refused to give up her bus seat.|1955
12-08|John Lennon was killed in New York.|1980
12-17|The first full episode of The Simpsons aired.|1989
12-26|The Beatles' I Want to Hold Your Hand was released in the US.|1963
`.trim().split('\n').map((l) => {
  const [md, text, year] = l.split('|');
  return { md, full: text, year: Number(year) };
});
