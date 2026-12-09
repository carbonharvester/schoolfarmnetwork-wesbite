import teamMatthew from './media/team-matthew.webp';
import teamMargaret from './media/team-margaret.webp';
import teamDenis from './media/team-denis.webp';
import field from './media/field-1600.webp';
import fieldSmall from './media/field-640.webp';
import farmSchool from './media/real-farm-school.webp';
import farmSchoolSmall from './media/real-farm-school-800.webp';
import harvestPiles from './media/real-harvest-piles.webp';
import harvestPilesSmall from './media/real-harvest-piles-800.webp';
import sorting from './media/real-sorting.webp';
import sortingSmall from './media/real-sorting-800.webp';
import harvestBend from './media/real-harvest-bend.webp';
import harvestBendSmall from './media/real-harvest-bend-800.webp';
import onionsSchool from './media/real-onions-school.webp';
import onionsSchoolSmall from './media/real-onions-school-800.webp';
import landPloughed from './media/real-land-ploughed.webp';
import landPloughedSmall from './media/real-land-ploughed-800.webp';
import kidsTree from './media/real-kids-tree.webp';
import kidsTreeSmall from './media/real-kids-tree-800.webp';
import harvestSchoolLarge from './media/real-harvest-school-2400.webp';
import harvestSchool from './media/real-harvest-school.webp';
import harvestSchoolSmall from './media/real-harvest-school-800.webp';
import dripRows from './media/real-drip-rows.webp';
import dripRowsSmall from './media/real-drip-rows-800.webp';
import kidsDrone from './media/real-kids-drone.webp';
import kidsDroneSmall from './media/real-kids-drone-800.webp';
import uniformSewing from './media/real-uniform-sewing.webp';
import uniformSewingSmall from './media/real-uniform-sewing-800.webp';
import uniformCrowd from './media/real-uniform-crowd.webp';
import uniformCrowdSmall from './media/real-uniform-crowd-800.webp';
import landPlough from './media/real-land-plough.webp';
import landPloughSmall from './media/real-land-plough-800.webp';
import harvestPair from './media/real-harvest-pair.webp';
import harvestPairSmall from './media/real-harvest-pair-800.webp';
import harvestClassroom from './media/real-harvest-classroom.webp';
import harvestClassroomSmall from './media/real-harvest-classroom-800.webp';
import harvestLook from './media/real-harvest-look.webp';
import harvestLookSmall from './media/real-harvest-look-800.webp';
import yellowKids from './media/real-yellow-kids.webp';
import yellowKidsSmall from './media/real-yellow-kids-800.webp';
import yellowKidsLarge from './media/real-yellow-kids-2400.webp';
import kidsClass from './media/real-kids-class.webp';
import kidsClassSmall from './media/real-kids-class-800.webp';
const asset=(src:string,small:string,alt:string,width=1168,height=880,large?:string)=>({src,srcSet:`${small} 800w, ${src} ${width}w`+(large?`, ${large} 2400w`:''),alt,width,height});
export const media={
 field:asset(field,fieldSmall,'Rows of onions on drip irrigation at our first school farm, Oloosirkon Primary in Kajiado.',1600,1067),
 farmSchool:asset(farmSchool,farmSchoolSmall,'Our first farm, planted on school land right beside the classrooms and water towers of Oloosirkon Primary in Kajiado.',1600,1067),
 harvestPiles:asset(harvestPiles,harvestPilesSmall,'Harvested red onions piled along the drip lines at our first school farm, with farm workers behind.',1600,1067),
 sorting:asset(sorting,sortingSmall,'Women from the community sort the onion harvest at our first school farm in Kajiado.',1600,1067),
 harvestBend:asset(harvestBend,harvestBendSmall,'A young woman pulls red onions from drip-irrigated rows at our first school farm in Kajiado.',1600,1067),
 onionsSchool:asset(onionsSchool,onionsSchoolSmall,'Freshly lifted onions on our first school farm, with the school buildings behind.',1600,1067),
 landPloughed:asset(landPloughed,landPloughedSmall,'Freshly ploughed school land in Kajiado, ready for a new farm.',1600,1067),
 kidsTree:asset(kidsTree,kidsTreeSmall,'Pupils play on a fallen tree at the edge of their school field in Kenya.',1600,1067),
 harvestSchool:asset(harvestSchool,harvestSchoolSmall,'A woman holds a bundle of red onions at our first school farm, with the classrooms of Oloosirkon Primary behind her.',1600,1067,harvestSchoolLarge),
 dripRows:asset(dripRows,dripRowsSmall,'Drip irrigation lines running through onion rows at our first school farm.',1600,1067),
 kidsDrone:asset(kidsDrone,kidsDroneSmall,'From above, pupils play across a wide school field in Kenya, ringed by trees and classrooms.',1600,897),
 uniformSewing:asset(uniformSewing,uniformSewingSmall,'A tailor sews school uniforms in a garment workshop in Kenya.',1600,1067),
 uniformCrowd:asset(uniformCrowd,uniformCrowdSmall,'Pupils gather in the school courtyard in their uniforms.',1600,1067),
 landPlough:asset(landPlough,landPloughSmall,'A tractor ploughs open land beside a primary school in Kajiado.',1600,1067),
 harvestPair:asset(harvestPair,harvestPairSmall,'Two women carry bundles of red onions at our first school farm, with the classrooms of Oloosirkon Primary behind them.',1600,1067),
 harvestClassroom:asset(harvestClassroom,harvestClassroomSmall,'A woman harvests onions a short walk from the classrooms at Oloosirkon Primary in Kajiado.',1600,1067),
 harvestLook:asset(harvestLook,harvestLookSmall,'A young woman lifts onions at our first school farm, with a classroom behind her.',1600,1067),
 yellowKids:asset(yellowKids,yellowKidsSmall,'Pupils in yellow school shirts smile on their way to school in Kenya.',1600,1067,yellowKidsLarge),
 kidsClass:asset(kidsClass,kidsClassSmall,'Pupils in maroon jumpers follow a lesson in their classroom in Kenya.',1600,897),
 team:{matthew:teamMatthew,margaret:teamMargaret,denis:teamDenis} as Record<string,string>
};
