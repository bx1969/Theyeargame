const Q = {};
// Add your own questions here. Format: 'Question text|year'
const parse = (s) => s.trim().split('\n').map((l) => {
  const i = l.lastIndexOf('|');
  return { text: l.slice(0, i).trim(), year: Number(l.slice(i + 1)) };
});

Q.history = parse(`
What year did the Titanic sink?|1912
What year did World War I begin?|1914
What year did American women win the right to vote with the 19th Amendment?|1920
What year did Charles Lindbergh fly solo across the Atlantic?|1927
What year did the stock market crash that led into the Great Depression?|1929
What year did the Empire State Building open?|1931
What year did the Hindenburg airship burn?|1937
What year did World War II begin in Europe?|1939
What year was Pearl Harbor attacked?|1941
What year was D-Day?|1944
What year did India gain independence from Britain?|1947
What year did the Korean War begin?|1950
What year was Elizabeth II crowned Queen?|1953
What year did Rosa Parks refuse to give up her bus seat?|1955
What year did the Soviet Union launch Sputnik?|1957
What year did Alaska and Hawaii become US states?|1959
What year did construction of the Berlin Wall begin?|1961
What year was the Cuban Missile Crisis?|1962
What year was President John F. Kennedy assassinated?|1963
What year was the US Civil Rights Act signed?|1964
What year did humans first walk on the Moon?|1969
What year was the first Earth Day?|1970
What year did Richard Nixon resign?|1974
What year did the Vietnam War end with the fall of Saigon?|1975
What year did the US celebrate its Bicentennial?|1976
What year did Margaret Thatcher become Prime Minister?|1979
What year did Mount St. Helens erupt in Washington State?|1980
What year did Sandra Day O'Connor join the US Supreme Court?|1981
What year did the space shuttle Challenger break apart?|1986
What year did the Berlin Wall fall?|1989
What year was Nelson Mandela released from prison?|1990
What year did the Soviet Union dissolve?|1991
What year was Nelson Mandela elected President of South Africa?|1994
What year was Dolly the sheep born, the first mammal cloned from an adult cell?|1996
What year did Princess Diana die?|1997
What year did Google become a company?|1998
What year did Wikipedia launch?|2001
What year did euro notes and coins enter circulation?|2002
What year did Facebook launch?|2004
What year did Hurricane Katrina hit New Orleans?|2005
What year did the first iPhone go on sale?|2007
What year was Barack Obama first elected President?|2008
What year were 33 Chilean miners rescued from underground?|2010
What year did Prince William marry Kate Middleton?|2011
What year did the Curiosity rover land on Mars?|2012
What year did the UK vote to leave the European Union?|2016
What year did a total solar eclipse cross the US from Oregon to South Carolina?|2017
What year did fire badly damage Notre-Dame in Paris?|2019
What year did the WHO declare COVID-19 a pandemic?|2020
What year did the container ship Ever Given block the Suez Canal?|2021
What year did Queen Elizabeth II die?|2022
What year was Charles III crowned King?|2023
`);

Q.sports = parse(`
What year were the first Winter Olympics held, in Chamonix?|1924
What year was the first FIFA World Cup played?|1930
What year did Jesse Owens win four gold medals in Berlin?|1936
What year did Joe DiMaggio hit safely in 56 straight games?|1941
What year did Jackie Robinson break baseball's color barrier?|1947
What year did Roger Bannister run the first sub-four-minute mile?|1954
What year did Don Larsen pitch a perfect game in the World Series?|1956
What year did Pelé win his first World Cup?|1958
What year did Wilt Chamberlain score 100 points in one game?|1962
What year did Cassius Clay, later Muhammad Ali, first beat Sonny Liston?|1964
What year did England win the men's World Cup?|1966
What year was the first Super Bowl played?|1967
What year did Joe Namath guarantee a Super Bowl win and deliver?|1969
What year did Secretariat win the Triple Crown?|1973
What year did Billie Jean King beat Bobby Riggs in the Battle of the Sexes?|1973
What year did Hank Aaron pass Babe Ruth's home run record?|1974
What year did Ali and Frazier fight the Thrilla in Manila?|1975
What year did Nadia Comaneci score the first Olympic perfect 10 in gymnastics?|1976
What year did ESPN go on the air?|1979
What year did the US hockey team pull off the Miracle on Ice?|1980
What year did Michael Jordan join the Chicago Bulls?|1984
What year did the Chicago Bears win their first Super Bowl?|1986
What year did Maradona score the Hand of God goal?|1986
What year did Wayne Gretzky get traded to the Los Angeles Kings?|1988
What year did Buster Douglas knock out Mike Tyson?|1990
What year did the original Dream Team win Olympic basketball gold?|1992
What year did a players' strike cancel the World Series?|1994
What year did Cal Ripken Jr. break the consecutive games record?|1995
What year did Tiger Woods win his first Masters?|1997
What year did the WNBA play its first season?|1997
What year did Mark McGwire and Sammy Sosa chase the home run record?|1998
What year did Brandi Chastain score the winning World Cup penalty kick?|1999
What year did Tom Brady win his first Super Bowl?|2002
What year did the Boston Red Sox end the Curse of the Bambino?|2004
What year did Zinedine Zidane headbutt his way out of the World Cup final?|2006
What year did Michael Phelps win eight golds at one Olympics?|2008
What year did Usain Bolt run 100 meters in 9.58 seconds?|2009
What year did South Africa host the men's World Cup?|2010
What year did London host its most recent Summer Olympics?|2012
What year did Germany beat Brazil 7-1 at the World Cup?|2014
What year did American Pharoah win the Triple Crown?|2015
What year did the Chicago Cubs end their 108-year title drought?|2016
What year did Leicester City win the Premier League at long odds?|2016
What year did the Philadelphia Eagles win their first Super Bowl?|2018
What year did Tiger Woods win his fifth Masters?|2019
What year were the delayed Tokyo Summer Olympics held?|2021
What year did Lionel Messi win the World Cup?|2022
What year did LeBron James become the NBA's all-time leading scorer?|2023
What year did Paris host the Summer Olympics for the third time?|2024
`);

Q.entertainment = parse(`
What year were the first Academy Awards held?|1929
What year did the original King Kong hit theaters?|1933
What year did Disney premiere Snow White and the Seven Dwarfs?|1937
What year did The Wizard of Oz come out?|1939
What year did Citizen Kane come out?|1941
What year did It's a Wonderful Life premiere?|1946
What year did I Love Lucy debut?|1951
What year did Disneyland open in California?|1955
What year did The Twilight Zone debut?|1959
What year did Psycho come out?|1960
What year did Doctor Who first air?|1963
What year did The Sound of Music hit theaters?|1965
What year did the original Star Trek series debut?|1966
What year did 2001: A Space Odyssey premiere?|1968
What year did Sesame Street debut?|1969
What year did The Godfather come out?|1972
What year did Jaws come out?|1975
What year did Saturday Night Live debut?|1975
What year did the first Star Wars movie come out?|1977
What year was Pac-Man released?|1980
What year did MTV launch?|1981
What year did E.T. the Extra-Terrestrial come out?|1982
What year did the final episode of M*A*S*H air?|1983
What year did Ghostbusters come out?|1984
What year did Back to the Future come out?|1985
What year did The Oprah Winfrey Show go national?|1986
What year did The Simpsons begin as its own half-hour series?|1989
What year did Nintendo release the original Game Boy?|1989
What year did Jurassic Park come out?|1993
What year did Friends debut?|1994
What year did Pulp Fiction come out?|1994
What year did the first Toy Story come out?|1995
What year did Titanic, the James Cameron movie, come out?|1997
What year was the first Harry Potter book published in the UK?|1997
What year did the Seinfeld finale air?|1998
What year did The Matrix come out?|1999
What year did Survivor debut in the US?|2000
What year did the first Lord of the Rings movie come out?|2001
What year did American Idol debut?|2002
What year did Finding Nemo come out?|2003
What year did the US version of The Office debut?|2005
What year was the first YouTube video uploaded?|2005
What year did Breaking Bad debut?|2008
What year did the first Avatar movie come out?|2009
What year did Game of Thrones debut?|2011
What year did Frozen come out?|2013
What year did Stranger Things debut?|2016
What year did Pokémon Go launch?|2016
What year did Black Panther come out?|2018
What year did Parasite win Best Picture at the Oscars?|2020
What year did Squid Game debut?|2021
What year did Barbie and Oppenheimer open on the same day?|2023
`);

Q.musicart = parse(`
What year did Gershwin premiere Rhapsody in Blue?|1924
What year did Grant Wood paint American Gothic?|1930
What year did Dalí paint The Persistence of Memory?|1931
What year did Picasso paint Guernica?|1937
What year did Edward Hopper paint Nighthawks?|1942
What year did Frida Kahlo die?|1954
What year did Elvis Presley release Heartbreak Hotel?|1956
What year did the Guggenheim Museum open in New York?|1959
What year did Buddy Holly die in a plane crash?|1959
What year did Andy Warhol first show his Campbell's Soup Cans?|1962
What year did the Beatles first play The Ed Sullivan Show?|1964
What year did Bob Dylan go electric at the Newport Folk Festival?|1965
What year did the Beatles release Sgt. Pepper's?|1967
What year was the Woodstock festival?|1969
What year did Jimi Hendrix die?|1970
What year did the Beatles publicly break up?|1970
What year did Pablo Picasso die?|1973
What year did Pink Floyd release The Dark Side of the Moon?|1973
What year did Queen release Bohemian Rhapsody?|1975
What year did Elvis Presley die?|1977
What year did Fleetwood Mac release Rumours?|1977
What year did Sony release the first Walkman?|1979
What year was John Lennon killed?|1980
What year did Michael Jackson release the album Thriller?|1982
What year did Prince release Purple Rain?|1984
What year was the Live Aid concert?|1985
What year did Andy Warhol die?|1987
What year did Guns N' Roses release Appetite for Destruction?|1987
What year did Keith Haring die?|1990
What year did Nirvana release Nevermind?|1991
What year did Whitney Houston release I Will Always Love You?|1992
What year did Kurt Cobain die?|1994
What year was Tupac Shakur killed?|1996
What year did the Spice Girls release Wannabe?|1996
What year did the Guggenheim Museum Bilbao open?|1997
What year did Britney Spears release ...Baby One More Time as a single?|1998
What year did Napster launch?|1999
What year did Apple release the first iPod?|2001
What year did Eminem release Lose Yourself?|2002
What year did Beyoncé release her first solo album?|2003
What year did Green Day release American Idiot?|2004
What year did Amy Winehouse release Back to Black?|2006
What year did Taylor Swift release her first album?|2006
What year did Michael Jackson die?|2009
What year did Adele release the album 21?|2011
What year did Gangnam Style become a worldwide hit?|2012
What year did David Bowie die?|2016
What year did Prince die?|2016
What year did a Banksy shred itself right after being auctioned?|2018
What year did Lil Nas X release Old Town Road?|2018
What year did a banana duct-taped to a wall sell at Art Basel Miami Beach?|2019
What year did Taylor Swift start the Eras Tour?|2023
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
  return { md, text, year: Number(year) };
});
