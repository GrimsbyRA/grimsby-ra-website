const meetings=[{date:"2027-04-05",title:"Grimsby RA meeting",venue:"",time:"",topic:""}];
// Only include adult appointments already approved for public display.
// Fields: date (YYYY-MM-DD), name, role, competition, publicApproval (true), adult (true), url (public match listing).
const appointments=[];
const scenarios=[
[15,"A throw-in flies straight into the opposition goal. No one touches it.","Goal kick|Goal|Retake",0,"A throw cannot score directly. The ball entered the opponents’ goal, so they take a goal kick."],
[11,"A forward receives the ball directly from a team-mate’s goal kick beyond the second-last opponent.","Offside|Play on|Retake",1,"There’s no offside offence when receiving directly from a goal kick."],
[13,"An indirect free kick goes straight into the opposition goal. You correctly signalled it and nobody touched the ball.","Goal|Retake|Goal kick",2,"A second player must touch the ball for a goal to count from an indirect free kick."],
[9,"Part of the ball still overhangs the touchline in the air. The assistant has a clear view.","Throw-in|Play on|Dropped ball",1,"The entire ball must cross the line. The line itself is part of the field."],
[17,"A corner curls straight into the opposition goal without a touch or any offence.","Goal|Goal kick|Retake",0,"A corner can score directly against the other team."],
[8,"Straight from kick-off, the ball goes into the kicker’s own goal. No one else touches it.","Own goal|Retake|Corner to opponents",2,"An untouched kick-off into the team’s own goal gives the other side a corner."],
[4,"A player covers a bracelet with tape before kick-off. Can they play wearing it?","Yes, if padded|No, remove it|Only with the captain’s approval",1,"Jewellery must come off. Tape does not make it acceptable."],
[16,"A goal kick is kicked and clearly moves, but stays inside the penalty area. When is it in play?","When it leaves the area|When another player touches it|It is already in play",2,"The kick and clear movement put the ball in play."],
[12,"A player makes a reckless challenge on an opponent in midfield. No other offence occurs. Which card?","Yellow|Red|No card",0,"A reckless challenge disregards the danger to the opponent and requires a caution."],
[3,"An adult eleven-a-side team is down to six players after a sending-off. Can the match restart?","Yes|No|Only with both captains’ consent",1,"A standard eleven-a-side match needs at least seven players per team."],
[15,"A throw-in enters the field and rolls directly into the thrower’s own goal untouched.","Goal|Retake|Corner to opponents",2,"An untouched throw into the thrower’s own goal gives the opposition a corner."],
[11,"An attacker is in an offside position but does not interfere with anyone, play the ball or gain an advantage. A team-mate scores legally.","Goal|Offside|Dropped ball",0,"Position alone is insufficient. The attacker has not committed an offside offence."],
[9,"A pass hits the referee, stays on the pitch and gives the other team possession. What is the restart?","Indirect free kick|Dropped ball|Play continues",1,"Contact with an official that changes possession while the ball stays in play calls for a dropped ball."],
[10,"The goalkeeper throws the ball from their own penalty area directly into the other goal without another touch.","Goal|Corner|Goal kick",2,"A goalkeeper cannot score against the other team directly with a throw."],
[13,"A direct free kick goes untouched into the kicker’s own goal.","Corner to opponents|Own goal|Retake",0,"A free kick straight into the team’s own goal results in a corner."],
[11,"A forward in an offside position receives the ball straight from a team-mate’s throw-in.","Offside|Play on|Retake",1,"A direct throw-in is one of the three restart exceptions to offside."],
[8,"At a dropped ball, one player touches it twice and shoots into the opponent’s goal. No other player has touched it.","Goal|Retake|Goal kick",2,"Two different players must touch the ball before a goal can count from a dropped ball."],
[12,"An ordinary careless trip in midfield stops play. There’s no promising attack or other reason for a card.","Direct free kick, no card|Indirect free kick|Direct free kick and caution",0,"Careless tripping is a direct free kick offence. Carelessness alone does not merit a card."],
[17,"A defender stands six metres from the corner arc before the kick in a standard adult match. What distance is required?","Five metres|9.15 metres from the arc|Two metres",1,"Opponents must give 9.15 metres measured from the corner arc until the kick is in play."],
[15,"An opponent is a metre from the point on the touchline where a throw is to be taken. How far back should they be?","One metre|9.15 metres|At least two metres",2,"For a throw-in the minimum distance is two metres from that point on the line."]];
const laws={3:"the-players",4:"the-players-equipment",8:"the-start-and-restart-of-play",9:"the-ball-in-and-out-of-play",10:"determining-the-outcome-of-a-match",11:"offside",12:"fouls-and-misconduct",13:"free-kicks",15:"the-throw-in",16:"the-goal-kick",17:"the-corner-kick"};
