// This is your entry file! Refer to it when you render:
// npx remotion render <entry-file> HelloWorld out/video.mp4

// import {Fragment} from 'react';
import {registerRoot} from 'remotion';

import {SponsorComposition} from './templates/sponsors/Sponsors.composition'

const RemotionRoot = () => {
	return (
		<>
			<SponsorComposition />
		</>
	);
};


registerRoot(RemotionRoot);