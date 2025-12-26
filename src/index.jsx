/** @jsx h */
import { h, render } from './dom';
import './styles/styles.scss';

const dom = (
    <div
        className="HelloContainer"
        rainbow={ {
            colors: ['red', 'blue', 'green', 'white'],
            direction: 'radial'
        } }
        isExpandable
    >
        <h1 className="header-1">Hello</h1>
        <h2 className="header-2">World</h2>
        <div>
            Tester man!
        </div>
    </div>
);

const $root = document.getElementById('root').appendChild(render(dom));