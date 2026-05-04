import {loadFont} from '@remotion/google-fonts/Poppins';
import {AbsoluteFill, Img, Sequence, staticFile} from 'remotion';

import {Eruption} from '../../design/Eruption';
// import {Transition} from './components/Transition';
// import {VolcampProps, VolcampTalk} from './components/VolcampTalk';

const {fontFamily} = loadFont();

export default ({
	level,
	logoUrl
}) => {
	return (
		<AbsoluteFill style={{background: '#4F993F', fontFamily}}>
			<Sequence name="ConferenceName" durationInFrames={300}>
				<Img
					src={staticFile('/images/volcampText.svg')}
					width={600}
					height={200}
					style={{
						position: 'absolute',
						top: 40,
						left: '50%',
						transform: 'translateX(-50%)',
						margin: '100px auto',
						zIndex: 10,
					}}
				/>
			</Sequence>
			<Sequence name="Eruption" durationInFrames={300}>
				<Eruption theme={level}/>
			</Sequence>
			<Sequence name="Eruption" from={130}>
				<Img
					src={logoUrl}
					width="30%"
					height={300}
					style={{
						position: 'absolute',
						bottom: '10%',
						left: '50%',
						transform: 'translateX(-50%)',
						zIndex: 20
					}}
				/>
			</Sequence>
		</AbsoluteFill>
	);
};