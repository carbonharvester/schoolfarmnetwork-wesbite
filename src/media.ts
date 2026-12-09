import hero from './media/new-hero.webp';
import heroSmall from './media/new-hero-800.webp';
import school from './media/new-school.webp';
import schoolSmall from './media/new-school-800.webp';
import nutrition from './media/new-nutrition.webp';
import nutritionSmall from './media/new-nutrition-800.webp';
import opportunity from './media/local-opportunity.webp';
import opportunitySmall from './media/local-opportunity-800.webp';
import learning from './media/new-learning.webp';
import learningSmall from './media/new-learning-800.webp';
import teamMatthew from './media/team-matthew.webp';
import teamMargaret from './media/team-margaret.webp';
import teamDenis from './media/team-denis.webp';
import field from './media/field-1600.webp';
import fieldSmall from './media/field-640.webp';
import harvestWoman from './media/real-harvest-woman.webp';
import harvestWomanSmall from './media/real-harvest-woman-800.webp';
import harvestField from './media/real-harvest-field.webp';
import harvestFieldSmall from './media/real-harvest-field-800.webp';
import harvestPair from './media/real-harvest-pair.webp';
import harvestPairSmall from './media/real-harvest-pair-800.webp';
import onions from './media/real-onions.webp';
import onionsSmall from './media/real-onions-800.webp';
import founder from './media/real-founder-pupils.webp';
import founderSmall from './media/real-founder-pupils-800.webp';
import schoolLand from './media/real-school-land.webp';
import schoolLandSmall from './media/real-school-land-800.webp';
import harvestSchool from './media/real-harvest-school.webp';
import harvestSchoolSmall from './media/real-harvest-school-800.webp';
import harvestBend from './media/real-harvest-bend.webp';
import harvestBendSmall from './media/real-harvest-bend-800.webp';
import harvestClassroom from './media/real-harvest-classroom.webp';
import harvestClassroomSmall from './media/real-harvest-classroom-800.webp';
import pupils from './media/real-pupils-aerial.webp';
import pupilsSmall from './media/real-pupils-aerial-800.webp';
import togoUniforms from './media/real-togo-uniforms.webp';
import togoUniformsSmall from './media/real-togo-uniforms-800.webp';
import kidsCourtyard from './media/real-kids-courtyard.webp';
import kidsCourtyardSmall from './media/real-kids-courtyard-800.webp';
import kidsDrone from './media/real-kids-drone.webp';
import kidsDroneSmall from './media/real-kids-drone-800.webp';
import kidsDesks from './media/real-kids-desks.webp';
import kidsDesksSmall from './media/real-kids-desks-800.webp';
import kidsClass from './media/real-kids-class.webp';
import kidsClassSmall from './media/real-kids-class-800.webp';
import kidsWaving from './media/real-kids-waving.webp';
import kidsWavingSmall from './media/real-kids-waving-800.webp';
import uniformSewing from './media/real-uniform-sewing.webp';
import uniformSewingSmall from './media/real-uniform-sewing-800.webp';
import landPlough from './media/real-land-plough.webp';
import landPloughSmall from './media/real-land-plough-800.webp';
import landClassroom from './media/real-land-classroom.webp';
import landClassroomSmall from './media/real-land-classroom-800.webp';
import groundGroup from './media/real-ground-group.webp';
import groundGroupSmall from './media/real-ground-group-800.webp';
import communityGroup from './media/real-community-group.webp';
import communityGroupSmall from './media/real-community-group-800.webp';
const asset=(src:string,small:string,alt:string,width=1168,height=880)=>({src,srcSet:`${small} 800w, ${src} ${width}w`,alt,width,height});
export const media={
 hero:asset(hero,heroSmall,'AI-generated illustrative scene of two Kenyan public-school friends chatting during a break, wearing burgundy uniforms.',1344,752),
 school:asset(school,schoolSmall,'AI-generated illustrative scene of blue-uniformed pupils walking through a modest coastal Kenyan public school.',1344,752),
 priorities:[
 asset(nutrition,nutritionSmall,'AI-generated illustrative scene of a Kenyan school lunch of cooked rice, kidney-bean stew and greens on a stainless plate.'),
 asset(opportunity,opportunitySmall,'AI-generated illustrative scene of young Kenyan adult women working together in an outdoor vegetable nursery.'),
 asset(learning,learningSmall,'AI-generated illustrative scene of pupils in tan uniforms learning with their teacher in a Kenyan public-school classroom.')
 ],
 field:asset(field,fieldSmall,'Rows of onions on drip irrigation at our first school farm, Oloosirkon Primary in Kajiado.',1600,1067),
 harvestWoman:asset(harvestWoman,harvestWomanSmall,'A woman from the community carries freshly pulled red onions during the harvest at our first school farm, Oloosirkon Primary in Kajiado.',1600,1067),
 harvestField:asset(harvestField,harvestFieldSmall,'A woman harvests onions under a wide sky at our first school farm, Oloosirkon Primary in Kajiado.',1600,1067),
 harvestPair:asset(harvestPair,harvestPairSmall,'Two women carry bundles of red onions at our first school farm, with the classrooms of Oloosirkon Primary behind them.',1600,1067),
 onions:asset(onions,onionsSmall,'A pile of freshly harvested red onions from our first school farm.',1600,1067),
 founder:asset(founder,founderSmall,'Matthew Benjamin with pupils in maroon uniforms at a primary school in Kenya.',1182,665),
 schoolLand:asset(schoolLand,schoolLandSmall,'Pupils in blue uniforms play on a wide, open field of unused land at a Kenyan primary school.',1080,720),
 harvestSchool:asset(harvestSchool,harvestSchoolSmall,'A woman holds a bundle of red onions at our first school farm, with the classrooms of Oloosirkon Primary behind her.',1600,1067),
 harvestBend:asset(harvestBend,harvestBendSmall,'A young woman pulls red onions from drip-irrigated rows at our first school farm in Kajiado.',1600,1067),
 harvestClassroom:asset(harvestClassroom,harvestClassroomSmall,'A woman harvests onions a short walk from the classrooms at Oloosirkon Primary in Kajiado.',1600,1067),
 pupils:asset(pupils,pupilsSmall,'Pupils in maroon uniforms wave up at the camera on their school field in Kenya, with Matthew Benjamin among them.',1600,1066),
 togoUniforms:asset(togoUniforms,togoUniformsSmall,'Young children in Togo wearing new pink gingham school uniforms.',768,512),
 kidsCourtyard:asset(kidsCourtyard,kidsCourtyardSmall,'A pupil laughs as she runs across her school courtyard in Kenya, with classmates behind her.',1600,899),
 kidsDrone:asset(kidsDrone,kidsDroneSmall,'From above, pupils play across a wide school field in Kenya, ringed by trees and classrooms.',1600,897),
 kidsDesks:asset(kidsDesks,kidsDesksSmall,'Pupils smile from their desks in a classroom in Kenya.',1600,895),
 kidsClass:asset(kidsClass,kidsClassSmall,'Pupils in maroon jumpers look up at the board during a lesson in Kenya.',1600,897),
 kidsWaving:asset(kidsWaving,kidsWavingSmall,'A class of pupils in maroon jumpers wave at the camera in front of a chalkboard.',1600,897),
 uniformSewing:asset(uniformSewing,uniformSewingSmall,'A tailor sews school uniforms in a garment workshop in Kenya.',1600,1067),
 landPlough:asset(landPlough,landPloughSmall,'A tractor ploughs open land beside a primary school in Kajiado.',1600,1067),
 landClassroom:asset(landClassroom,landClassroomSmall,'Freshly turned school land beside the classrooms and water tank, ready to farm.',1600,1067),
 groundGroup:asset(groundGroup,groundGroupSmall,'Pupils, visiting students and our team with spades and watering cans on the school farm.',1600,1067),
 communityGroup:asset(communityGroup,communityGroupSmall,'Pupils, families, teachers and visiting students together at the school.',1600,1067),
 team:{matthew:teamMatthew,margaret:teamMargaret,denis:teamDenis} as Record<string,string>
};
